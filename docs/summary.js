// summary.js — the page's "Summary" tab: Oklahoma at a glance, major projects with the basis of every value
// (P primary / S secondary / U unknown), the corporate entities behind them, everything that is not known, and the
// other sites of the statewide inventory. Data: entities-data.js (window.ENTITIES) and the map's statewide layer (DCSW).
// Load after timeline.js (it adds its button to the timeline's Map | Timeline switch).
(function () {
  'use strict';
  var E = window.ENTITIES;
  if (!E || typeof map === 'undefined') return;
  var SW = (typeof DCSW !== 'undefined' && DCSW && DCSW.features) ? DCSW.features.map(function (f) { return f.properties; }) : [];
  var FS = (typeof FACTS !== 'undefined' && FACTS && FACTS.sources) ? FACTS.sources : {};
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var src = function (x) { if (Array.isArray(x)) return x; if (FS[x]) return FS[x]; return [String(x), String(x)]; };
  var link = function (x) { var s = src(x); return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + (/^https?:/.test(s[1]) ? ' ↗' : '') + '</a>'; };
  var badge = function (b) { return '<span class="sm-b sm-' + b + '" title="' + esc(E.levels[b] || '') + '">' + ({ P: 'Primary', S: 'Secondary', U: 'Unknown' }[b] || b) + '</span>'; };

  var css = [
    '.sm-ov{position:absolute;inset:0;z-index:1001;background:#f7f6f2;color:#1d1d1b;display:none;flex-direction:column;font:14px/1.5 system-ui,sans-serif;cursor:auto}',
    '.sm-ov.open{display:flex}',
    '.sm-head{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 16px;border-bottom:1px solid #d8d6cf;background:#fff}',
    '.sm-head h2{margin:0;font-size:18px}.sm-upd{color:#6b6a65;font-size:12px}',
    '.sm-x{margin-left:auto;border:0;background:none;font-size:22px;cursor:pointer;color:#444}',
    '.sm-body{overflow:auto;padding:12px 16px 40px}',
    '.sm-body h3{margin:18px 0 6px;font-size:15px}',
    '.sm-legend{font-size:12px;color:#444}.sm-legend span{margin-right:12px}',
    '.sm-b{display:inline-block;border-radius:9px;padding:0 7px;font-size:11px;font-weight:600;white-space:nowrap}',
    '.sm-P{background:#1f6f43;color:#fff}.sm-S{background:#2f5f8f;color:#fff}.sm-U{background:#8e8e93;color:#fff}',
    '.sm-glance{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px}',
    '.sm-k{background:#fff;border:1px solid #e0ded6;border-radius:8px;padding:8px 10px}.sm-k b{display:block;font-size:20px}.sm-k span{font-size:12px;color:#555}',
    '.sm-card{background:#fff;border:1px solid #e0ded6;border-radius:8px;margin:8px 0;padding:8px 10px}',
    '.sm-card h4{margin:0;font-size:15px}.sm-card .sm-meta{font-size:12px;color:#555;margin-bottom:4px}',
    '.sm-t{width:100%;border-collapse:collapse;font-size:13px}',
    '.sm-t td,.sm-t th{border-top:1px solid #eee;padding:4px 6px;vertical-align:top;text-align:left}',
    '.sm-t td:first-child{width:22%;color:#444;font-weight:600}.sm-t td.sm-bc{width:1%}',
    '.sm-src{font-size:11px;color:#555}.sm-src a{margin-right:8px;color:#2a5d8f}',
    '.sm-row-U td{color:#666}',
    '.sm-wrap{overflow-x:auto}',
    '@media (max-width:700px){.sm-t td:first-child{width:auto}.sm-t td,.sm-t th{display:block;border:0;padding:2px 4px}.sm-t tr{display:block;border-top:1px solid #eee;padding:4px 0}}'
  ].join('');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---------- at a glance (counted from the data on this page) ----------
  var S = E.sites, rowOf = function (s, re) { return (s.rows || []).filter(function (r) { return re.test(r[0]); })[0]; };
  var opP = 0, opS = 0, opU = 0, powP = 0, mwP = 0, waterKnown = 0;
  S.forEach(function (s) {
    var op = rowOf(s, /^(Operator|Applicant)/); if (op) { if (op[2] === 'P') opP++; else if (op[2] === 'S') opS++; else opU++; }
    var pw = rowOf(s, /^Power$/); if (pw && pw[2] === 'P') powP++;
    var mw = rowOf(s, /^(Power \(MW\)|Capacity)$/); if (mw && mw[2] === 'P' && /\d/.test(mw[1])) mwP++;
    var wa = rowOf(s, /^Water$/); if (wa && wa[2] !== 'U') waterKnown++;
  });
  var swBy = {}; SW.forEach(function (p) { swBy[p.status] = (swBy[p.status] || 0) + 1; });
  var stName = { operating: 'operating', construction: 'under construction', proposed: 'proposed / planned', cancelled: 'cancelled' };
  var glance = [
    [S.length, 'major projects tracked in detail'],
    [opP, 'with the operator named by the company or a record'],
    [opS, 'with the operator named only in news reports'],
    [opU, 'with the operator not public'],
    [powP, 'with the utility named in a primary source'],
    [mwP, 'with a megawatt figure from a primary source'],
    [waterKnown, 'with a water or cooling statement'],
    [SW.length, 'sites in the statewide inventory (' + Object.keys(swBy).map(function (k) { return swBy[k] + ' ' + (stName[k] || k); }).join(', ') + ')']
  ];

  // ---------- build ----------
  var html = [];
  html.push('<p class="sm-legend">Each value is marked by its source: ' + badge('P') + ' <span>' + esc(E.levels.P) + '</span>' + badge('S') + ' <span>' + esc(E.levels.S) + '</span>' + badge('U') + ' <span>' + esc(E.levels.U) + '</span><br>Figures that only trackers, blogs or tips give are not used, not even as “unconfirmed”.</p>');
  html.push('<h3>Oklahoma at a glance</h3><div class="sm-glance">' + glance.map(function (g) { return '<div class="sm-k"><b>' + g[0] + '</b><span>' + esc(g[1]) + '</span></div>'; }).join('') + '</div>');
  html.push('<h3>Major projects</h3>');
  S.forEach(function (s) {
    html.push('<div class="sm-card" id="sm-' + esc(s.id) + '"><h4>' + esc(s.name) + '</h4><div class="sm-meta">' + esc(s.place) + ' · ' + esc(s.status) + '</div><table class="sm-t">' +
      s.rows.map(function (r) { return '<tr class="sm-row-' + r[2] + '"><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + (r[3] && r[3].length ? '<div class="sm-src">' + r[3].map(link).join('') + '</div>' : '') + '</td><td class="sm-bc">' + badge(r[2]) + '</td></tr>'; }).join('') +
      '</table></div>');
  });
  html.push('<h3>Corporate entities</h3><div class="sm-wrap"><table class="sm-t"><tr><th>Company</th><th>Entity</th><th>Project</th><th>How it is known</th><th></th></tr>' +
    E.entities.map(function (e) { return '<tr class="sm-row-' + e[4] + '"><td>' + esc(e[0]) + '</td><td>' + esc(e[1]) + '</td><td>' + esc(e[2]) + '</td><td>' + esc(e[3]) + (e[5] && e[5].length ? '<div class="sm-src">' + e[5].map(link).join('') + '</div>' : '') + '</td><td class="sm-bc">' + badge(e[4]) + '</td></tr>'; }).join('') + '</table></div>');
  var unk = [];
  S.forEach(function (s) { s.rows.forEach(function (r) { if (r[2] === 'U') unk.push([s.name, r[0], r[1]]); }); });
  E.entities.forEach(function (e) { if (e[4] === 'U') unk.push([e[2], 'Who stands behind ' + e[1], e[3]]); });
  html.push('<h3>Unknown or not public (' + unk.length + ')</h3><div class="sm-wrap"><table class="sm-t"><tr><th>Project</th><th>Item</th><th>Status</th></tr>' +
    unk.map(function (u) { return '<tr class="sm-row-U"><td>' + esc(u[0]) + '</td><td>' + esc(u[1]) + '</td><td>' + esc(u[2]) + '</td></tr>'; }).join('') + '</table></div>');
  // other sites of the statewide inventory (those not covered above); basis of the lead fact from its own wording
  var covered = {}; S.forEach(function (s) { if (s.sw) covered[s.sw] = 1; });
  var basisOf = function (t) { return /\((operator|company|project site|City of|County)|ODEQ|Secretary of State/i.test(t) ? 'P' : /news list|News 9|KJRH|KOKH|OKC Fox|Enid News|Energy Today|Tulsa Flyer|Freedom|KSWO|Public Radio|KRMG|News On 6/i.test(t) ? 'S' : 'U'; };
  var other = SW.filter(function (p) { return !covered[p.id]; });
  html.push('<h3>Other sites in the statewide inventory (' + other.length + ')</h3><div class="sm-wrap"><table class="sm-t"><tr><th>Site</th><th>Operator / developer</th><th>Status</th><th>Lead fact</th><th></th></tr>' +
    other.map(function (p) { var f = (p.facts || [])[0] || {}, b = f.f ? basisOf(f.f) : 'U';
      return '<tr class="sm-row-' + b + '"><td>' + esc(p.name) + '<div class="sm-src">' + esc(p.place || '') + (p.mw ? ' · ' + esc(p.mw) : '') + '</div></td><td>' + esc(p.who) + '</td><td>' + esc(stName[p.status] || p.status) + '</td><td>' + esc(f.f || 'No fact recorded') +
        ((f.links || []).length ? '<div class="sm-src">' + f.links.map(function (l) { return link(l); }).join('') + '</div>' : '') + '</td><td class="sm-bc">' + badge(b) + '</td></tr>'; }).join('') + '</table></div>');

  // ---------- overlay + switch button ----------
  var container = map.getContainer();
  var ov = document.createElement('div'); ov.className = 'sm-ov'; ov.setAttribute('role', 'region'); ov.setAttribute('aria-label', 'Summary');
  ov.innerHTML = '<div class="sm-head"><h2>Oklahoma summary</h2><span class="sm-upd">Updated ' + esc(E.updated) + '</span><button class="sm-x" type="button" title="Back to map (Esc)" aria-label="Close summary">×</button></div><div class="sm-body">' + html.join('') + '</div>';
  container.appendChild(ov);
  if (L && L.DomEvent) { L.DomEvent.disableClickPropagation(ov); L.DomEvent.disableScrollPropagation(ov); }
  ['keydown', 'dblclick', 'mousedown', 'touchstart', 'pointerdown', 'wheel', 'contextmenu'].forEach(function (t) { ov.addEventListener(t, function (e) { if (!(t === 'keydown' && e.key === 'Escape')) e.stopPropagation(); }); });
  var sw = document.querySelector('.tl-switch');
  var bSum = document.createElement('button'); bSum.type = 'button'; bSum.textContent = 'Summary'; bSum.setAttribute('aria-pressed', 'false');
  if (sw) sw.appendChild(bSum);
  var others = sw ? Array.prototype.filter.call(sw.querySelectorAll('button'), function (b) { return b !== bSum; }) : [];
  var pressed = [];
  function open() {
    pressed = others.map(function (b) { return b.getAttribute('aria-pressed'); });
    others.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    bSum.setAttribute('aria-pressed', 'true'); ov.classList.add('open');
    try { document.dispatchEvent(new CustomEvent('tl-mode', { detail: 'summary' })); } catch (e) {}
  }
  function close(restore) {
    if (!ov.classList.contains('open')) return;
    ov.classList.remove('open'); bSum.setAttribute('aria-pressed', 'false');
    if (restore) others.forEach(function (b, i) { b.setAttribute('aria-pressed', pressed[i] || 'false'); });
    var back = restore && others[1] && pressed[1] === 'true' ? 'timeline' : 'map';   // closing over the timeline returns to the timeline
    try { document.dispatchEvent(new CustomEvent('tl-mode', { detail: back })); } catch (e) {}
  }
  bSum.addEventListener('click', function () { if (ov.classList.contains('open')) close(true); else open(); });
  others.forEach(function (b) { b.addEventListener('click', function () { close(false); }, true); });
  ov.querySelector('.sm-x').addEventListener('click', function () { close(true); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(true); });
})();
