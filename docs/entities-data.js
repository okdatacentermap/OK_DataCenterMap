// entities-data.js — data for the page's "Summary" tab: major projects, the corporate entities behind them,
// and what is NOT known. Published with the page; no build step.
//
// Every value carries a basis:
//   P  primary   — the company itself, or a government record (agenda, minutes, plan, permit, filing, parcel record)
//   S  secondary — a named, reputable news report that was read
//   U  unknown / not public — no primary or reputable secondary source. Tracker, blog and tip figures are NOT used, not even
//      as "unconfirmed" (standing rule): a U line says what is missing, never what a tracker claims.
// Sources: a key of the map's Facts & sources registry, or [title, url].
// Only facts already verified for the map or the timeline go here. Do not tie an entity to a company unless a source says so.
// Each site also carries
//   tags   [name, role, basis] — operator, end customer, developer, entity of record, tenant, parent ... Builders (ODEQ
//          construction-permit filers) are added automatically from the map's permit records (map.permits). One tag list
//          drives the map's Company / entity filter, the timeline's filter and the Summary cards: picking any tag shows the site.
//   map    what the site is on the map: groups (whole project groups), items (regex on item names / operators / owners),
//          sw (statewide point id), permits (permit-layer project names)
//   match  extra keyword rule for timeline entries (entries filed under the site's groups are included anyway)
window.ENTITIES = {
  updated: '2026-12-04',
  levels: {
    P: 'Primary: the company itself or a government record',
    S: 'Secondary: a reputable news report',
    U: 'Unknown / not public: no primary or reputable secondary source'
  },
  sites: [
    { id: 'anthem', name: 'Project Anthem', place: 'East Tulsa, Wagoner County', group: 'anthem', status: 'Under construction (ground broken 2026-04-21)',
      tags: [['Meta', 'operator', 'P'], ['Atmoss LLC', 'entity of record', 'P'], ['Atmoss LLC', 'developer', 'S']], map: { groups: ['anthem'], permits: ['Project Anthem'] }, match: 'Anthem|Atmoss',
      rows: [
        ['Operator', 'Meta', 'P', ['meta_hello', 'okcommerce']],
        ['Entity of record', 'Atmoss LLC: owner of the tract (plat, deeds); a Delaware LLC whose members are not named in the state record', 'P', ['plat', 'sos_atmoss']],
        ['Developer', 'Atmoss LLC', 'S', ['dcd_atmoss']],
        ['Acreage', 'About 340 acres (plat: ±339 ac); Atmoss also bought about 199 acres in Section 7 in April 2026', 'P', ['plat', 'clerk']],
        ['Building area', '2 million+ sq ft campus; the site plan shows four buildings of 348,000, 297,000, 51,000 and 22,000 sq ft', 'P', ['meta_hello', 'plat_ext']],
        ['Power', 'PSO', 'P', ['meta_hello', 'okcommerce']],
        ['Power (MW)', 'Not public', 'U', []],
        ['Water', 'Closed-loop liquid cooling, “zero water for a majority of the year”; City water and wastewater at full cost', 'P', ['meta_hello']],
        ['Investment', '$1 billion+ (Meta); the incentive agreement cites at least $800 million', 'P', ['meta_hello', 'lda']],
        ['Jobs', 'About 100 operational jobs', 'P', ['meta_hello']]
      ] },
    { id: 'clydesdale', name: 'Project Clydesdale', place: 'Unincorporated Tulsa County, north of Owasso', group: 'clydesdale', status: 'In development',
      tags: [['Google', 'end customer', 'P'], ['Beale Infrastructure', 'developer', 'P'], ['Clydesdale Tulsa Holdings LLC', 'entity of record', 'P'], ['Quartz Mountain Holdings LLC', 'entity of record, c/o', 'P'], ['Blue Owl Digital Infrastructure', 'entity of record, c/o', 'P'], ['Clydesdale B2, LLC', 'adjacent owner, c/o Blue Owl (Google notice)', 'P'], ['Quartz Mountain EL JV, LLC', 'adjacent owner, c/o Blue Owl (Google notice)', 'P']], map: { groups: ['clydesdale'], permits: ['Project Clydesdale'] }, match: 'Clydesdale',
      rows: [
        ['Operator / end customer', 'Google. Google LLC’s Data Center Act notice to the Corporation Commission (2026-10-15) carries the “Clydesdale Large Load Customer Notice Information Map”; Google also lists a new Tulsa County campus (2026). News reports named Google in August 2026.', 'P', [['Google LLC notice of intent to the Corporation Commission, 2026-10-15', 'https://oklahoma.gov/content/dam/ok/en/occ/documents/pu/data-center-act/notice-of-intent-submissions/2026-10-15-google-tulsa-county.pdf'], 'g_ok', 'clyd_dcd', 'clyd_krmg']],
        ['Land purchase', 'Google LLC bought land on 2026-08-21 (its notice); the adjacent owners it notified include Clydesdale B2, LLC, the Clydesdale Property Owners Association and Quartz Mountain EL JV, LLC (all c/o Blue Owl Digital Infrastructure Advisors), and private neighbours', 'P', [['Google LLC notice of intent to the Corporation Commission, 2026-10-15', 'https://oklahoma.gov/content/dam/ok/en/occ/documents/pu/data-center-act/notice-of-intent-submissions/2026-10-15-google-tulsa-county.pdf']]],
        ['Developer', 'Beale Infrastructure', 'P', ['clyd_beale']],
        ['Entity of record', 'Clydesdale Tulsa Holdings LLC (c/o Quartz Mountain Holdings LLC) on Lot 1 Block 1 of the Clydesdale plat; the reserve parcel is c/o Blue Owl Digital Infrastructure', 'P', [['Tulsa County parcel records (INCOG parcel layer), read 2026-09-29', 'https://assessor.tulsacounty.org/']]],
        ['Acreage', 'About 506 acres (PUD); 496 acres in the plat lots', 'P', [['Tulsa County parcel records (INCOG parcel layer), read 2026-09-29', 'https://assessor.tulsacounty.org/'], 'clyd_dcd']],
        ['Power', 'PSO (planned utility in Google’s notice)', 'P', [['Google LLC notice of intent to the Corporation Commission, 2026-10-15', 'https://oklahoma.gov/content/dam/ok/en/occ/documents/pu/data-center-act/notice-of-intent-submissions/2026-10-15-google-tulsa-county.pdf'], 'clyd_krmg']],
        ['Power (MW)', 'Not public', 'U', []],
        ['Water', 'Not stated in the sources used here', 'U', []]
      ] },
    { id: 'mustang', name: 'Project Mustang', place: 'Claremore, Rogers County', group: 'mustang', status: 'Property sale closed; permitting ahead (City, 2026-08-28)',
      tags: [['Beale Infrastructure', 'developer', 'P'], ['Quartz Mountain Properties, LLC', 'entity of record', 'P'], ['Mustang Tulsa Holdings LLC', 'entity of record, parcel', 'P']], map: { groups: ['mustang'], permits: ['Project Mustang'] }, match: 'Mustang|Claremore',
      rows: [
        ['Operator / end customer', 'Not named. The City says the owner, developer and eventual end customer is “a domestically owned, publicly traded company”.', 'U', ['must_faq', 'must_fox']],
        ['Developer', 'Beale Infrastructure', 'P', ['must_beale']],
        ['Entity of record', 'Quartz Mountain Properties, LLC, the Project Plan’s “Company”, acting through a U.S. data center developer the plan does not name', 'P', ['must_plan']],
        ['Acreage', 'About 255 acres; three surveyed incentive districts of 89.3, 115.0 and 76.8 acres', 'P', ['must_plan']],
        ['Building area', 'Not stated (site plan: two buildings; height within 50 ft)', 'U', ['must_beale']],
        ['Power', 'Claremore Public Works Authority (a GRDA wholesale customer) under a Retail Electric Service Agreement; no on-site generation', 'P', ['must_beale']],
        ['Power (MW)', 'Not public', 'U', []],
        ['Water', 'City of Claremore; closed-loop, air-cooled primary cooling', 'P', ['must_beale']],
        ['Investment', 'At least $1 billion per phase, up to three phases', 'P', ['must_plan']],
        ['Payments', 'About $180.5 million in payments in lieu of tax over 25 years', 'P', ['must_beale', 'must_fox']],
        ['Jobs', 'About 35 direct jobs in Phase 1 (average about $75,000)', 'P', ['must_plan']]
      ] },
    { id: 'spring', name: 'Project Spring', place: 'Sand Springs, Osage County', group: 'spring', status: 'Approved 2026-02-03',
      tags: [['Google', 'operator, reported', 'S'], ['Horizon Development LLC', 'entity of record', 'S']], map: { groups: ['spring'], permits: ['Project Spring'] }, match: 'Project Spring|Sand Springs',
      rows: [
        ['Operator', 'Google, as reported: Horizon Development LLC is “identified with Google” (KRMG) and the Tulsa Flyer reports Google connected. Google’s own Oklahoma page does not list Sand Springs.', 'S', ['spring_fly', ['KRMG — Project Spring one step closer (2026-08-20)', 'https://krmg.com/2026/08/20/project-spring-is-one-step-closer-for-sand-springs-after-judges-dismissal/'], 'g_ok']],
        ['Entity of record', 'Horizon Development LLC (bought the land on Jul 2, 2026, after Project Spring LLC)', 'S', [['KRMG — Project Spring one step closer (2026-08-20)', 'https://krmg.com/2026/08/20/project-spring-is-one-step-closer-for-sand-springs-after-judges-dismissal/']]],
        ['Acreage', 'About 827 acres', 'P', ['spring_site']],
        ['Power (MW)', 'Not public', 'U', []],
        ['Water', 'Not stated in the sources used here', 'U', []],
        ['Litigation', 'Protect Sand Springs Alliance annexation suit pending in Tulsa County (AG moved to intervene, Oct 2026); a separate rezoning suit; Council executive session on CV-26-439 and CV-26-509 (2026-10-26)', 'S', [['News 9 — Oklahoma AG joins Sand Springs annexation lawsuit', 'https://www.news9.com/data-centers-in-oklahoma/oklahoma-attorney-sand-springs-annexation-lawsuit'], ['Sand Springs City Council minutes, Oct 26, 2026', 'https://www.sandspringsok.gov/AgendaCenter/ViewFile/Minutes/_10262026-2438']]]
      ] },
    { id: 'pryor', name: 'Google, Pryor (MidAmerica Industrial Park)', place: 'Pryor, Mayes County', group: 'maip', status: 'Operating',
      tags: [['Google', 'operator', 'P'], ['Myall, LLC', 'entity of record', 'P']], map: { items: 'Myall', permits: ['Myall, LLC data center (MidAmerica)'] }, match: 'Pryor|Myall|Mayes County',
      rows: [
        ['Operator', 'Google (operating site in Pryor, announced 2007)', 'P', ['g_ok']],
        ['Entity of record', 'Myall, LLC holds the ODEQ permits for a data center at 4581 Webb St in the park; the permits do not name its owner', 'P', ['odeq_myall']],
        ['Investment', 'More than $15 billion in Oklahoma since 2007 (Google, statewide figure); expansions reported by Oklahoma Commerce', 'P', ['g_ok', 'g_pryor_exp']],
        ['Power', 'GRDA serves MidAmerica Industrial Park', 'P', ['grda_maip']],
        ['Acreage', 'Not stated in a primary or reputable secondary source used here', 'U', []],
        ['Water', 'Not stated in the sources used here', 'U', []]
      ] },
    { id: 'stillwater', name: 'Google, Stillwater', place: 'Stillwater, Payne County', sw: 'stillwater', status: 'In development',
      tags: [['Google', 'operator', 'P']], map: { sw: 'stillwater' }, match: 'Stillwater',
      rows: [
        ['Operator', 'Google (new campus in development, announced 2025)', 'P', ['g_ok']],
        ['Acreage', 'About 202 acres over three lots; final plat approved 2025-11-13', 'S', [['OK Energy Today — construction gets go-ahead for Stillwater data center', 'https://www.okenergytoday.com/2025/11/construction-gets-go-ahead-for-stillwater-data-center/']]],
        ['Power (MW)', 'Not public', 'U', []]
      ] },
    { id: 'coresci', name: 'Core Scientific, Port of Muskogee', place: 'Muskogee', group: 'coresci', status: 'First building leased; more under construction',
      tags: [['Core Scientific', 'operator', 'P'], ['CoreWeave', 'customer', 'P'], ['Polaris DS', 'entity being acquired', 'P']], map: { groups: ['coresci'], permits: ['Core Scientific (Port Muskogee)'] }, match: 'Core Scientific|CoreWeave|Polaris',
      rows: [
        ['Operator', 'Core Scientific; a 100 MW HPC data center for CoreWeave', 'P', ['core_pr']],
        ['Capacity', 'Target 1.5 GW gross (about 1.0 GW leasable); a 70 MW leased building and an 82.5 MW building under construction', 'P', ['core_0506']],
        ['Acreage', 'About 250 acres secured', 'P', ['core_0506']],
        ['Power', 'Polaris DS (being acquired): 440 MW gross contracted with OG&E', 'P', ['core_0506']],
        ['Water', 'Not stated in the sources used here', 'U', []]
      ] },
    { id: 'springboard', name: 'Springboard data center', place: 'Council Hill, Muskogee County', group: 'muskconf', status: 'County plan approved 2025-08-11',
      tags: [['Acacia House Group LLC', 'entity of record', 'P']], map: { groups: ['muskconf'], permits: ['Springboard data center (Council Hill)'] }, match: 'Springboard|Acacia House',
      rows: [
        ['Operator', 'Not named. The County’s plan says “a leading U.S.-based data center operator”.', 'U', ['spring_plan']],
        ['Entity of record', 'Acacia House Group LLC', 'P', ['spring_plan']],
        ['Acreage', '320.14 acres, four incentive districts', 'P', ['spring_plan']],
        ['Building area', 'About 300,000 sq ft per data center, up to four phases', 'P', ['spring_plan']],
        ['Investment', 'At least $1 billion per phase', 'P', ['spring_plan']],
        ['Jobs', 'At least 50 in Phase 1 (average at least $75,000)', 'P', ['spring_plan']],
        ['Power (MW)', 'Not public', 'U', []]
      ] },
    { id: 'scissortail', name: 'Project Scissortail', place: 'Muskogee', status: 'Under construction (KTUL)',
      tags: [], map: { permits: ['Project Scissortail (Muskogee)'] }, match: 'Scissortail',
      rows: [
        ['Operator', 'Not named in the sources read', 'U', ['ktul_musk']],
        ['Permits', 'ODEQ OKR1036185 “Scissortail – Muskogee” and OKR1038242 “Scissortail Offsite Improvements”', 'P', ['odeq_in']]
      ] },
    { id: 'emerald', name: 'Project Emerald', place: 'Near Kiowa, Pittsburg County', sw: 'iren-emerald', status: 'Incentive districts tabled 2026-06-22',
      tags: [['IREN', 'developer / operator', 'S'], ['Emerald ProjectCo', 'entity of record', 'P'], ['Emerald Project Inc', 'entity of record', 'P']], map: { sw: 'iren-emerald' }, match: 'Project Emerald|Emerald Project|\\bIREN\\b',
      rows: [
        ['Applicant / operator', 'IREN', 'S', [['KJRH — Commissioners put brakes on incentives for hyperscale data center (2026-06-22)', 'https://www.kjrh.com/news/local-news/commissioners-put-brakes-on-incentives-for-hyperscale-data-center']]],
        ['Entity of record', 'Emerald ProjectCo (County project plan) / Emerald Project Inc (Data Center Act notices, 2026-07-10 and 2026-08-07)', 'P', [['Pittsburg County — notice of public hearings, Emerald ProjectCo Data Center project plan', 'https://pittsburg.okcounties.org/file/widget/publication_for_public_hearings_20.pdf'], ['OCC — Data Center Act notices of intent', 'https://oklahoma.gov/occ/divisions/public-utility/energy/electric-utility/data-center-customer-ratepayer-protection-act.html']]],
        ['Land purchases', 'Emerald ProjectCo Inc. (a Delaware corporation) bought land on 2026-07-10 and 2026-08-07 for “a data center site, including associated power infrastructure”; the July plat shows parcels 0000-33-03N-13E-0-101-06 and 0000-34-03N-13E-0-204-01 on Doyle Rd and N Five Mile Rd, beside the Kiowa Power Partners plant. The notices do not name IREN.', 'P', [['Emerald ProjectCo notice of intent, land bought 2026-07-10 (OCC)', 'https://oklahoma.gov/content/dam/ok/en/occ/documents/pu/data-center-act/notice-of-intent-submissions/2026-07-10-emerald-projectco-pittsburg-county-battles-112.pdf'], ['Emerald ProjectCo notice of intent, land bought 2026-08-07 (OCC)', 'https://oklahoma.gov/content/dam/ok/en/occ/documents/pu/data-center-act/notice-of-intent-submissions/2026-08-7-emerald-projectco-pittsburg-county-drake-95.pdf']]],
        ['Company statement', 'IREN announced a 1.6 GW, about 2,000-acre Oklahoma campus (2026-02-05) without naming the county', 'P', [['IREN — 1.6 GW data center campus in Oklahoma', 'https://iren.com/resources/news/iren-oklahoma-1-6gw-data-center-campus']]],
        ['Acreage', 'About 2,000 acres on both sides of S Kiowa Lake Rd', 'S', [['KJRH — Commissioners put brakes on incentives for hyperscale data center (2026-06-22)', 'https://www.kjrh.com/news/local-news/commissioners-put-brakes-on-incentives-for-hyperscale-data-center']]],
        ['Power', 'PSO (planned utility in Emerald ProjectCo’s notices)', 'P', [['Emerald ProjectCo notice of intent, land bought 2026-07-10 (OCC)', 'https://oklahoma.gov/content/dam/ok/en/occ/documents/pu/data-center-act/notice-of-intent-submissions/2026-07-10-emerald-projectco-pittsburg-county-battles-112.pdf']]],
        ['Water', 'Closed-loop liquid cooling (IREN, as reported)', 'S', [['KJRH — Commissioners put brakes on incentives for hyperscale data center (2026-06-22)', 'https://www.kjrh.com/news/local-news/commissioners-put-brakes-on-incentives-for-hyperscale-data-center']]],
        ['Jobs', '100 permanent jobs (IREN, as reported)', 'S', [['KJRH — Commissioners put brakes on incentives for hyperscale data center (2026-06-22)', 'https://www.kjrh.com/news/local-news/commissioners-put-brakes-on-incentives-for-hyperscale-data-center']]]
      ] },
    { id: 'thunderbird', name: 'Project Thunderbird', place: 'Enid, Garfield County', sw: 'thunderbird', status: 'Three rezonings passed 2026-10-27 (6-1)',
      tags: [['Plainsmen Holdings, LLC', 'developer; owners’ agent on the annexation petition', 'P'], ['Pollard Farm Land LLC', 'landowner, annexation petitioner', 'P']], map: { sw: 'thunderbird' }, match: 'Thunderbird|Plainsm[ae]n',
      rows: [
        ['Developer', 'Plainsmen Holdings, LLC', 'S', [['Freedom 96.9 — City Commission passes Project Thunderbird rezoning requests', 'https://www.freedom969.com/local/city-commission-passes-project-thunderbird-rezoning-requests-in-special-meeting'], ['Enid News & Eagle — Enid natives announce data center, power project (2026-09-08)', 'https://www.enidnews.com/news/local_news/enid-natives-announce-local-data-center-power-generation-project/article_0465bc43-e183-4d3a-b602-9afd55ff300e.html']]],
        ['Operator / end customer', 'Not named', 'U', []],
        ['Acreage', 'About 1,652 acres on four campuses', 'S', [['Enid News & Eagle — Enid natives announce data center, power project (2026-09-08)', 'https://www.enidnews.com/news/local_news/enid-natives-announce-local-data-center-power-generation-project/article_0465bc43-e183-4d3a-b602-9afd55ff300e.html']]],
        ['Power', 'Up to 3.3 GW of on-site generation', 'S', [['Enid News & Eagle — Enid natives announce data center, power project (2026-09-08)', 'https://www.enidnews.com/news/local_news/enid-natives-announce-local-data-center-power-generation-project/article_0465bc43-e183-4d3a-b602-9afd55ff300e.html']]],
        ['Water', 'Raw water from the new Kaw Lake pipeline; closed-loop cooling', 'S', [['Enid News & Eagle — Enid natives announce data center, power project (2026-09-08)', 'https://www.enidnews.com/news/local_news/enid-natives-announce-local-data-center-power-generation-project/article_0465bc43-e183-4d3a-b602-9afd55ff300e.html']]]
      ] },
    { id: 'opensky', name: 'Project Open Sky (Cloverleaf)', place: 'Piedmont, Canadian County', sw: 'cloverleaf', status: 'Rezoning approved 2026-12-03 (second reading); agreements pending',
      tags: [['Cloverleaf Infrastructure', 'developer', 'P'], ['Cimarron ProjectCo LLC', 'entity of record', 'P'], ['Cimarron DevCo LLC', 'entity of record', 'P']], map: { items: 'Cloverleaf|Open Sky', sw: 'cloverleaf' }, match: 'Cloverleaf|Open Sky|Cimarron ProjectCo',
      rows: [
        ['Developer', 'Cloverleaf Infrastructure (the City posts it as the Cloverleaf data center project)', 'P', ['pied_portal']],
        ['Entity of record', 'Cimarron ProjectCo LLC and Cimarron DevCo LLC (applicants)', 'P', ['pied_open']],
        ['Operator / end customer', 'Not named', 'U', []],
        ['Acreage', 'About 633 acres', 'P', ['pied_open']],
        ['Water', 'City water capped at 75,000 gallons a day; no wells', 'P', ['pied_open']],
        ['Power (MW)', 'Not stated in a primary source used here', 'U', []]
      ] },
    { id: 'blepiedmont', name: 'Beltline Energy, BLE Landholdings PUD', place: 'Piedmont, Kingfisher County', sw: 'ble-piedmont', status: 'Rezoning approved 2026-12-03 (second reading); agreements pending',
      tags: [['Beltline Energy', 'developer', 'P'], ['BLE Landholdings, LLC', 'entity of record', 'P']], map: { sw: 'ble-piedmont' }, match: 'BLE Landholdings|Beltline.*Piedmont|Piedmont.*Beltline',
      rows: [
        ['Developer', 'Beltline Energy (BLE Landholdings, LLC)', 'P', ['pied_portal']],
        ['Acreage', '321.3 acres', 'P', [['City of Piedmont — BLE Landholdings PUD', 'https://www.piedmont-ok.gov/DocumentCenter/View/983/Beltline-PUD-updated']]],
        ['Operator / end customer', 'Not named', 'U', []],
        ['Power (MW)', 'Not stated in a primary source used here', 'U', []]
      ] },
    { id: 'bleokc', name: 'Beltline Energy, Frisco Road', place: 'Oklahoma City, west of Yukon', sw: 'ble-okc', status: 'Rezoned 2026-10-27 (6-3)',
      tags: [['Beltline Energy', 'developer', 'S'], ['BLE Landholdings, LLC', 'entity of record', 'S']], map: { sw: 'ble-okc' }, match: 'Frisco Road|Frisco Rd',
      rows: [
        ['Developer', 'Beltline Energy (BLE Landholdings)', 'S', [['OK Energy Today — data center wins rezoning approval from OKC planning board', 'https://www.okenergytoday.com/2026/01/data-center-wins-rezoning-approval-from-okc-planning-board/']]],
        ['Acreage', '295.5 acres (111.5 at 3025 N Frisco Rd, 184 at 13921 NW 23rd St)', 'S', [['OK Energy Today — data center wins rezoning approval from OKC planning board', 'https://www.okenergytoday.com/2026/01/data-center-wins-rezoning-approval-from-okc-planning-board/']]],
        ['Conditions', 'Water use, electricity and noise conditions, including a 55-decibel limit', 'S', [['News 9 — Council approves rezoning with conditions', 'https://news9.com/data-centers-in-oklahoma/oklahoma-city-council-approves-rezoning-data-center-project'], ['OKC Fox — Council votes 6-3 to rezone', 'https://okcfox.com/news/local/once-in-a-century-development-okc-city-council-votes-6-3-to-rezone-land-for-data-center']]],
        ['Operator / end customer', 'Not named', 'U', []]
      ] },
    { id: 'lambda', name: 'Lambda, MidAmerica Industrial Park', place: 'Pryor area, Mayes County', status: 'Announced (2026-09)',
      tags: [['Lambda', 'operator', 'P']], map: {}, match: '\\bLambda\\b',
      rows: [
        ['Operator', 'Lambda (GPU cloud)', 'P', ['lambda_blog']],
        ['Jobs', 'Up to 1,000 construction and 100 permanent jobs; about $500 million in taxes over 10 years (company estimates)', 'P', ['lambda_blog']],
        ['Power', 'GRDA', 'P', ['lambda_blog']],
        ['Acreage / site', 'Not published (the site is not mapped)', 'U', []]
      ] },
    { id: 'fluidstack', name: 'Okmulgee data center (Fluidstack)', place: 'Okmulgee County, outside Okmulgee city limits', status: 'Proposed; first phase due by September 2027',
      tags: [['Fluidstack', 'operator', 'P'], ['Jane Street', 'tenant, reported', 'S']], map: {}, match: 'Fluidstack|Okmulgee',
      rows: [
        ['Operator', 'Fluidstack', 'P', [['Okmulgee Data Center (Fluidstack) — project site', 'https://www.okmulgeefluidstack.io/']]],
        ['First tenant', 'Jane Street (reported at the open house)', 'S', [['KRMG — Fluidstack open house (2026-07-21)', 'https://krmg.com/2026/07/21/okmulgee-residents-raise-concerns-during-fluidstack-data-center-open-house/']]],
        ['Schedule', 'First phase by September 2027, the last by September 2028', 'S', [['KRMG — Fluidstack open house (2026-07-21)', 'https://krmg.com/2026/07/21/okmulgee-residents-raise-concerns-during-fluidstack-data-center-open-house/']]],
        ['Cooling / noise', 'Closed-loop cooling; a 60 dB limit at the property line', 'S', [['KRMG — Fluidstack open house (2026-07-21)', 'https://krmg.com/2026/07/21/okmulgee-residents-raise-concerns-during-fluidstack-data-center-open-house/']]],
        ['Incentives', 'Not seeking local property-tax incentives', 'S', [['KRMG — Fluidstack open house (2026-07-21)', 'https://krmg.com/2026/07/21/okmulgee-residents-raise-concerns-during-fluidstack-data-center-open-house/']]],
        ['Site', 'Not published (near the Deep Fork Wildlife Refuge, per Mvskoke Media)', 'U', [['Mvskoke Media — Opposition to Okmulgee data center gains momentum (2026-08-14)', 'https://www.mvskokemedia.com/opposition-to-okmulgee-data-center-gains-momentum/']]],
        ['Power (MW)', 'Not public', 'U', []]
      ] },
    { id: 'oaiv', name: 'Oklahoma AI Ventures', place: 'Pawnee and Noble counties', status: 'Announced 2026-06-10',
      tags: [['Oklahoma AI Ventures LLC', 'entity of record', 'P'], ['Comstock Holding Companies', 'developer, joint venture', 'P'], ['Jericho', 'developer, joint venture', 'P']], map: {}, match: 'Oklahoma AI Ventures|Comstock|Jericho',
      rows: [
        ['Developer', 'Comstock Holding Companies and Jericho, a 50/50 joint venture', 'P', [['SEC — Comstock 8-K exhibit (Oklahoma AI Ventures)', 'https://www.sec.gov/Archives/edgar/data/0001299969/000162828026042075/jerichojvpr-finalfor8xk.htm']]],
        ['Acreage', '4,000+ acres secured', 'P', [['SEC — Comstock 8-K exhibit (Oklahoma AI Ventures)', 'https://www.sec.gov/Archives/edgar/data/0001299969/000162828026042075/jerichojvpr-finalfor8xk.htm']]],
        ['Power', 'Behind-the-meter natural-gas generation; gigawatt-class campuses targeted', 'P', [['SEC — Comstock 8-K exhibit (Oklahoma AI Ventures)', 'https://www.sec.gov/Archives/edgar/data/0001299969/000162828026042075/jerichojvpr-finalfor8xk.htm']]],
        ['Site / operator', 'Not published', 'U', []]
      ] },
    { id: 'gmuskogee', name: 'Google, Muskogee County campuses', place: 'Muskogee County (near Council Hill and Summit)', status: 'In development (announced 2025-11-20)',
      tags: [['Google', 'operator', 'P']], map: {}, match: 'Google.*Muskogee|Muskogee.*Google',
      rows: [
        ['Operator', 'Google (two new campuses announced with the Port and the County)', 'P', ['g_ok', ['Port Muskogee — Google announces two campuses', 'https://www.portmuskogee.com/google-announces-two-data-center-campuses-in-muskogee-county-oklahoma_news/']]],
        ['Locations', 'One “south and west of the Dal Tile plant” in Muskogee; one “about two miles north and east of” Council Hill', 'S', [['KRMG — officials share details (2025-11-25)', 'https://www.krmg.com/2025/11/25/officials-share-new-details-about-two-google-data-centers-coming-to-muskogee-county/']]],
        ['Power', '600 MW of new solar under NextEra agreements (Rush Springs Solar, Stephens County; High Spring Solar, Muskogee County)', 'P', [['Port Muskogee — Google announces two campuses', 'https://www.portmuskogee.com/google-announces-two-data-center-campuses-in-muskogee-county-oklahoma_news/']]],
        ['Mapped project', 'No record read ties Google to the Springboard or Scissortail projects', 'U', []]
      ] },
    { id: 'rockcreek', name: 'Rock Creek Data LLC, Mayes County', place: 'Mayes County, Sec 36 T23N R19E', sw: 'rockcreek', status: 'County road-use agreement approved 2026-11-23, 3-0 (posted minutes, not yet approved)',
      tags: [['Rock Creek Data LLC', 'entity of record', 'P']], map: { sw: 'rockcreek' }, match: 'Rock Creek Data',
      rows: [
        ['Entity of record', 'Rock Creek Data LLC (party to the county road-use agreement, approved 3-0 on Nov 23, 2026 per the posted minutes)', 'P', [['Mayes County Board of County Commissioners minutes, Nov 23, 2026 (item 18; tabled Nov 30, not yet approved)', 'https://mayes.okcounties.org/file/meetings/min1nov2326_2416.pdf'], ['Mayes County Board of County Commissioners agenda, Nov 23, 2026 (item 18)', 'https://mayes.okcounties.org/file/meetings/agenda_11-23-26_2411.pdf']]],
        ['Location', 'Section 36, Township 23 North, Range 19 East, Mayes County', 'P', [['Mayes County Board of County Commissioners agenda, Nov 23, 2026 (item 18)', 'https://mayes.okcounties.org/file/meetings/agenda_11-23-26_2411.pdf']]],
        ['Operator / end customer', 'Not named', 'U', []],
        ['Power (MW)', 'Not stated in a primary source used here', 'U', []]
      ] },
    { id: 'hostdigital', name: 'Host Digital, 43 MW data center', place: 'Northeast Oklahoma (city not named)', status: 'Lease signed 2026-08-31; delivery in the first half of 2027',
      tags: [['Host Digital', 'developer', 'P'], ['Healthy Choice Wellness Corp', 'parent', 'P']], map: {}, match: 'Host Digital',
      rows: [
        ['Developer', 'Host Digital (parent: Healthy Choice Wellness Corp)', 'P', [['GlobeNewswire — Host Digital lease (2026-08-31)', 'https://www.globenewswire.com/news-release/2026/08/31/3353118/0/en/hcwc-announces-host-digital-secures-1-25-billion-15-year-ai-data-center-lease.html']]],
        ['Capacity', '43 MW; $1.25 billion, 15-year take-or-pay lease', 'P', [['GlobeNewswire — Host Digital lease (2026-08-31)', 'https://www.globenewswire.com/news-release/2026/08/31/3353118/0/en/hcwc-announces-host-digital-secures-1-25-billion-15-year-ai-data-center-lease.html']]],
        ['Tenant', 'Not named (“a large private cloud-infrastructure company”, backstopped by an investment-grade U.S. technology company)', 'U', [['GlobeNewswire — Host Digital lease (2026-08-31)', 'https://www.globenewswire.com/news-release/2026/08/31/3353118/0/en/hcwc-announces-host-digital-secures-1-25-billion-15-year-ai-data-center-lease.html']]],
        ['Location', 'City not named', 'U', []]
      ] },
    { id: 'cerebras', name: 'Cerebras, Oklahoma City', place: 'Oklahoma City', status: 'Opened 2025-09-22',
      tags: [['Cerebras', 'operator', 'P'], ['Scale Datacenters', 'developer', 'P']], map: {}, match: 'Cerebras',
      rows: [
        ['Operator', 'Cerebras, built with Scale Datacenters', 'P', [['Cerebras — Oklahoma City data center', 'https://www.cerebras.ai/blog/okc']]],
        ['Cooling', 'Direct-to-chip, closed-loop water cooling', 'P', [['Cerebras — Oklahoma City data center', 'https://www.cerebras.ai/blog/okc']]],
        ['Capacity', '10 MW (news list)', 'S', [['News 9 — data-center list (2026-06-10)', 'https://www.news9.com/oklahoma-city-news/where-are-data-centers-are-being-built-oklahoma-list']]]
      ] },
    { id: 'northerndata', name: 'Northern Data, MidAmerica Industrial Park', place: 'Pryor, Mayes County', status: 'Announced 2022-03-10; current status not stated in a primary source',
      tags: [['Northern Data', 'developer', 'P']], map: {}, match: 'Northern Data',
      rows: [
        ['Developer', 'Northern Data (North American headquarters)', 'P', [['Oklahoma Commerce — Northern Data at MidAmerica Industrial Park', 'https://www.okcommerce.gov/northern-data-to-build-north-american-headquarters-at-midamerica-industrial-park/']]],
        ['Plan', 'At least $270 million on a 116-acre campus: an existing 100,000 sq ft building plus about 150,000 sq ft of new data centers over five years; up to 250 MW from GRDA; 150 jobs at first', 'P', [['Oklahoma Commerce — Northern Data at MidAmerica Industrial Park', 'https://www.okcommerce.gov/northern-data-to-build-north-american-headquarters-at-midamerica-industrial-park/']]],
        ['Current status', 'Not stated in a primary or reputable secondary source used here', 'U', []]
      ] },
    { id: 'okcse67', name: 'SE 67th data center (2040 Energy)', place: 'Oklahoma City', status: 'ODEQ stormwater permit 2024-10-10',
      tags: [['2040 Energy', 'developer, permit filer', 'P']], map: { permits: ['SE 67th Data Center (OKC)'], items: 'SE 67th' }, match: 'SE 67th|2040 Energy',
      rows: [
        ['Permit', 'ODEQ OKR1035918, filed by 2040 Energy', 'P', ['odeq_in']],
        ['Operator / owner of the site', 'Not resolved in the records read', 'U', []]
      ] },
    { id: 'okc7725', name: '7725 Connect data center', place: 'Oklahoma City, 7725 W Reno Ave', status: 'ODEQ stormwater permit for buildings G–O',
      tags: [['7725 Reno No 1 LLC', 'entity of record, permit filer', 'P']], map: { groups: ['okc'], permits: ['7725 Connect Data Center (OKC)'] }, match: '7725',
      rows: [
        ['Permit', 'ODEQ OKR1034039, filed by 7725 Reno No 1 LLC', 'P', ['odeq_in']],
        ['Parcel', '7725 W Reno Ave, Oklahoma County parcel record (7725 Reno 1 LLC)', 'P', []],
        ['Operator', 'Not named in the records read', 'U', []]
      ] },
    { id: 'smelter', name: 'Inola aluminum smelter (proposed)', place: 'Tulsa Port of Inola, Rogers County', group: 'inola', status: 'Proposed; Inola moratorium to 2027-04-07',
      tags: [['Oklahoma Primary Aluminum', 'developer', 'P'], ['EGA', 'joint-venture partner', 'P'], ['Century Aluminum', 'joint-venture partner', 'P']], map: { permits: ['Tulsa Port of Inola (smelter site)', 'Inola aluminum smelter (proposed)'], items: 'smelter|Oklahoma Primary Aluminum' }, match: 'smelter|Oklahoma Primary Aluminum|Century Aluminum|\\bEGA\\b',
      rows: [
        ['Developer', 'Oklahoma Primary Aluminum, a joint venture of EGA and Century Aluminum; a $4 billion primary smelter', 'P', ['smelt_ega']],
        ['Power', 'More than 1,000 MW round the clock (reported)', 'S', ['smelt_prt']],
        ['Local status', 'Inola’s moratorium runs to 2027-04-07; a smelting ban is on the April ballot', 'S', ['smelt_prt']],
        ['Jobs (developer study)', '7,000 average annual jobs, peak 10,600 in 2029 (developer-commissioned study)', 'S', ['smelt_fox23']]
      ] }
  ],
  // Corporate entities: who stands behind each entity of record, and how that is known.
  entities: [
    ['Meta Platforms', 'Atmoss LLC', 'Project Anthem', 'Atmoss LLC is the owner of record and is named the developer by DCD; Meta announced it will operate the data center. No record read states that Meta owns Atmoss.', 'S', ['dcd_atmoss', 'meta_hello', 'sos_atmoss']],
    ['Google', 'Myall, LLC', 'MidAmerica Industrial Park', 'Holds the ODEQ permits for a data center at 4581 Webb St; no record or reputable report read ties it to Google (only tracker sites do, and those are not used).', 'U', ['odeq_myall']],
    ['Google', 'Horizon Development LLC', 'Project Spring', 'Bought the Sand Springs site and is “identified with Google” in news reports; Google has not said so.', 'S', [['KRMG — Project Spring one step closer (2026-08-20)', 'https://krmg.com/2026/08/20/project-spring-is-one-step-closer-for-sand-springs-after-judges-dismissal/'], 'spring_fly']],
    ['Google', 'Google LLC', 'Project Clydesdale', 'Google LLC’s sworn Data Center Act notice (2026-10-15) carries the “Clydesdale Large Load Customer Notice Information Map”: land bought 2026-08-21, PSO as the planned utility.', 'P', [['Google LLC notice of intent to the Corporation Commission, 2026-10-15', 'https://oklahoma.gov/content/dam/ok/en/occ/documents/pu/data-center-act/notice-of-intent-submissions/2026-10-15-google-tulsa-county.pdf'], 'g_ok']],
    ['Beale Infrastructure', 'Clydesdale Tulsa Holdings LLC (c/o Quartz Mountain Holdings LLC)', 'Project Clydesdale', 'Owner of record of the plat lot; Beale lists the Tulsa County project on its site. No record read states the ownership link.', 'U', ['clyd_beale']],
    ['Blue Owl Digital Infrastructure', '(c/o on a parcel)', 'Project Clydesdale', 'Named c/o on the Clydesdale plat’s reserve parcel (county parcel record).', 'P', [['Tulsa County parcel records (INCOG parcel layer), read 2026-09-29', 'https://assessor.tulsacounty.org/']]],
    ['(not named in the plan)', 'Quartz Mountain Properties, LLC', 'Project Mustang', 'The City’s Project Plan names it the “Company”, acting through a U.S. data center developer it does not name; the City and Beale name Beale Infrastructure as developer.', 'P', ['must_plan', 'must_beale']],
    ['(not named)', 'Acacia House Group LLC', 'Springboard, Council Hill', 'Muskogee County’s plan: “a leading U.S.-based data center operator, acting through a subsidiary entity Acacia House Group LLC”.', 'P', ['spring_plan']],
    ['Beltline Energy', 'BLE Landholdings, LLC', 'Piedmont PUD; OKC Frisco Road', 'The City of Piedmont posts the PUD as the Beltline Energy data center project, BLE Landholdings, LLC.', 'P', ['pied_portal']],
    ['Cloverleaf Infrastructure', 'Cimarron ProjectCo LLC, Cimarron DevCo LLC', 'Project Open Sky, Piedmont', 'Applicants of the PUD the City posts as the Cloverleaf data center project.', 'P', ['pied_open', 'pied_portal']],
    ['IREN', 'Emerald ProjectCo / Emerald Project Inc', 'Project Emerald, Pittsburg County', 'The County notice and Corporation Commission notices name the Emerald entities; KJRH reports IREN as the applicant.', 'S', [['KJRH — Commissioners put brakes on incentives (2026-06-22)', 'https://www.kjrh.com/news/local-news/commissioners-put-brakes-on-incentives-for-hyperscale-data-center']]],
    ['Core Scientific', 'Polaris DS', 'Port of Muskogee', 'Core Scientific agreed to acquire Polaris DS (closing expected in the third quarter of 2026).', 'P', ['core_0506']],
    ['EGA and Century Aluminum', 'Oklahoma Primary Aluminum', 'Inola smelter (proposed)', 'Joint venture proposing the smelter at the Tulsa Port of Inola.', 'P', ['smelt_ega']]
  ]
};

// ---------- tag index (built in the page once DCSW / PERMITS exist): sites incl. the statewide inventory, builders from
// ODEQ permits, and one entry per name (key = name without punctuation / Inc / LLC, so spellings merge) ----------
window.buildEntityIndex = function (DCSW, PERMITS) {
  var E = window.ENTITIES || { sites: [] };
  var key = function (n) { return String(n).toLowerCase().replace(/\b(inc|llc|co|corp|company)\b/g, '').replace(/[^a-z0-9]/g, ''); };
  var clean = function (n) { return String(n).replace(/,?\s+(Inc\.?|LLC)\s*$/i, '').replace(/\s+/g, ' ').trim(); };
  var rxEsc = function (s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
  var stName = { operating: 'Operating', construction: 'Under construction', proposed: 'Proposed / planned', cancelled: 'Cancelled' };
  var basisOf = function (t) { return /\((operator|company|project site|City of|County)|ODEQ|Secretary of State/i.test(t) ? 'P' : /news list|News 9|KJRH|KOKH|OKC Fox|Enid News|Energy Today|Tulsa Flyer|Freedom|KSWO|Public Radio|KRMG|News On 6/i.test(t) ? 'S' : 'U'; };
  var sites = E.sites.map(function (s) { return Object.assign({}, s, { tags: (s.tags || []).slice(), map: s.map || {}, auto: false }); });
  var covered = {}; sites.forEach(function (s) { if (s.map.sw) covered[s.map.sw] = 1; });
  ((DCSW && DCSW.features) || []).forEach(function (f) { var p = f.properties; if (covered[p.id]) return;
    var lead = (p.facts || [])[0] || {}, b = lead.f ? basisOf(lead.f) : 'U';
    sites.push({ id: 'sw-' + p.id, name: p.name, place: p.place, status: stName[p.status] || p.status, auto: true, map: { sw: p.id, items: rxEsc(p.who) }, match: rxEsc(p.who),
      tags: [[p.who, p.status === 'operating' ? 'operator' : 'developer / operator', b]],
      rows: [['Operator / developer', p.who, b, []]].concat(p.mw ? [['Capacity', p.mw, b, []]] : []).concat((p.facts || []).map(function (x) { return ['Fact', x.f, basisOf(x.f), x.links || []]; })) }); });
  var byPermit = {}; sites.forEach(function (s) { (s.map.permits || []).forEach(function (n) { (byPermit[n] = byPermit[n] || []).push(s); }); });
  ((PERMITS && PERMITS.features) || []).forEach(function (f) { var p = f.properties; if (!p.who || !/^deq/.test(p.cat || '') || !byPermit[p.project]) return;
    byPermit[p.project].forEach(function (s) { if (!s.tags.some(function (t) { return key(t[0]) === key(p.who); })) s.tags.push([p.who, 'builder / ODEQ permit filer', 'P']); }); });
  var names = {};
  sites.forEach(function (s) {
    s.re = s.match ? new RegExp(s.match, 'i') : null; s.itemRe = s.map.items ? new RegExp(s.map.items, 'i') : null;
    s.tags.forEach(function (t) { var k = key(t[0]); if (!k) return;
      var n = names[k] = names[k] || { key: k, name: clean(t[0]), roles: [], sites: [] };
      if (n.roles.indexOf(t[1]) < 0) n.roles.push(t[1]); if (n.sites.indexOf(s) < 0) n.sites.push(s); });
  });
  return { sites: sites, names: names, key: key };
};
