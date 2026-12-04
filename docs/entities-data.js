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
window.ENTITIES = {
  updated: '2026-12-04',
  levels: {
    P: 'Primary: the company itself or a government record',
    S: 'Secondary: a reputable news report',
    U: 'Unknown / not public: no primary or reputable secondary source'
  },
  sites: [
    { id: 'anthem', name: 'Project Anthem', place: 'East Tulsa, Wagoner County', group: 'anthem', status: 'Under construction (ground broken 2026-04-21)',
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
      rows: [
        ['Operator', 'Google, named as the end customer in news reports', 'S', ['clyd_dcd', 'clyd_krmg']],
        ['Google’s own statements', 'Google lists a new campus in development in Tulsa County (2026); its Data Center Act notice reports land bought in Tulsa County on 2026-08-21 with PSO as the utility. Neither names the project.', 'P', ['g_ok', ['Google LLC notice of intent to the Corporation Commission, 2026-10-15', 'https://oklahoma.gov/content/dam/ok/en/occ/documents/pu/data-center-act/notice-of-intent-submissions/2026-10-15-google-tulsa-county.pdf']]],
        ['Developer', 'Beale Infrastructure', 'P', ['clyd_beale']],
        ['Entity of record', 'Clydesdale Tulsa Holdings LLC (c/o Quartz Mountain Holdings LLC) on Lot 1 Block 1 of the Clydesdale plat; the reserve parcel is c/o Blue Owl Digital Infrastructure', 'P', [['Tulsa County parcel records (INCOG parcel layer), read 2026-09-29', 'https://assessor.tulsacounty.org/']]],
        ['Acreage', 'About 506 acres (PUD); 496 acres in the plat lots', 'P', [['Tulsa County parcel records (INCOG parcel layer), read 2026-09-29', 'https://assessor.tulsacounty.org/'], 'clyd_dcd']],
        ['Power', 'PSO', 'S', ['clyd_krmg']],
        ['Power (MW)', 'Not public', 'U', []],
        ['Water', 'Not stated in the sources used here', 'U', []]
      ] },
    { id: 'mustang', name: 'Project Mustang', place: 'Claremore, Rogers County', group: 'mustang', status: 'Property sale closed; permitting ahead (City, 2026-08-28)',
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
      rows: [
        ['Operator', 'Google, as reported: Horizon Development LLC is “identified with Google” (KRMG) and the Tulsa Flyer reports Google connected. Google’s own Oklahoma page does not list Sand Springs.', 'S', ['spring_fly', ['KRMG — Project Spring one step closer (2026-08-20)', 'https://krmg.com/2026/08/20/project-spring-is-one-step-closer-for-sand-springs-after-judges-dismissal/'], 'g_ok']],
        ['Entity of record', 'Horizon Development LLC (bought the land on Jul 2, 2026, after Project Spring LLC)', 'S', [['KRMG — Project Spring one step closer (2026-08-20)', 'https://krmg.com/2026/08/20/project-spring-is-one-step-closer-for-sand-springs-after-judges-dismissal/']]],
        ['Acreage', 'About 827 acres', 'P', ['spring_site']],
        ['Power (MW)', 'Not public', 'U', []],
        ['Water', 'Not stated in the sources used here', 'U', []]
      ] },
    { id: 'pryor', name: 'Google, Pryor (MidAmerica Industrial Park)', place: 'Pryor, Mayes County', group: 'maip', status: 'Operating',
      rows: [
        ['Operator', 'Google (operating site in Pryor, announced 2007)', 'P', ['g_ok']],
        ['Entity of record', 'Myall, LLC holds the ODEQ permits for a data center at 4581 Webb St in the park; the permits do not name its owner', 'P', ['odeq_myall']],
        ['Investment', 'More than $15 billion in Oklahoma since 2007 (Google, statewide figure); expansions reported by Oklahoma Commerce', 'P', ['g_ok', 'g_pryor_exp']],
        ['Power', 'GRDA serves MidAmerica Industrial Park', 'P', ['grda_maip']],
        ['Acreage', 'Not stated in a primary or reputable secondary source used here', 'U', []],
        ['Water', 'Not stated in the sources used here', 'U', []]
      ] },
    { id: 'stillwater', name: 'Google, Stillwater', place: 'Stillwater, Payne County', sw: 'stillwater', status: 'In development',
      rows: [
        ['Operator', 'Google (new campus in development, announced 2025)', 'P', ['g_ok']],
        ['Acreage', 'About 202 acres over three lots; final plat approved 2025-11-13', 'S', [['OK Energy Today — construction gets go-ahead for Stillwater data center', 'https://www.okenergytoday.com/2025/11/construction-gets-go-ahead-for-stillwater-data-center/']]],
        ['Power (MW)', 'Not public', 'U', []]
      ] },
    { id: 'coresci', name: 'Core Scientific, Port of Muskogee', place: 'Muskogee', group: 'coresci', status: 'First building leased; more under construction',
      rows: [
        ['Operator', 'Core Scientific; a 100 MW HPC data center for CoreWeave', 'P', ['core_pr']],
        ['Capacity', 'Target 1.5 GW gross (about 1.0 GW leasable); a 70 MW leased building and an 82.5 MW building under construction', 'P', ['core_0506']],
        ['Acreage', 'About 250 acres secured', 'P', ['core_0506']],
        ['Power', 'Polaris DS (being acquired): 440 MW gross contracted with OG&E', 'P', ['core_0506']],
        ['Water', 'Not stated in the sources used here', 'U', []]
      ] },
    { id: 'springboard', name: 'Springboard data center', place: 'Council Hill, Muskogee County', group: 'muskconf', status: 'County plan approved 2025-08-11',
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
      rows: [
        ['Operator', 'Not named in the sources read', 'U', ['ktul_musk']],
        ['Permits', 'ODEQ OKR1036185 “Scissortail – Muskogee” and OKR1038242 “Scissortail Offsite Improvements”', 'P', ['odeq_in']]
      ] },
    { id: 'emerald', name: 'Project Emerald', place: 'Near Kiowa, Pittsburg County', sw: 'iren-emerald', status: 'Incentive districts tabled 2026-06-22',
      rows: [
        ['Applicant / operator', 'IREN', 'S', [['KJRH — Commissioners put brakes on incentives for hyperscale data center (2026-06-22)', 'https://www.kjrh.com/news/local-news/commissioners-put-brakes-on-incentives-for-hyperscale-data-center']]],
        ['Entity of record', 'Emerald ProjectCo (County project plan) / Emerald Project Inc (Data Center Act notices, 2026-07-10 and 2026-08-07)', 'P', [['Pittsburg County — notice of public hearings, Emerald ProjectCo Data Center project plan', 'https://pittsburg.okcounties.org/file/widget/publication_for_public_hearings_20.pdf'], ['OCC — Data Center Act notices of intent', 'https://oklahoma.gov/occ/divisions/public-utility/energy/electric-utility/data-center-customer-ratepayer-protection-act.html']]],
        ['Company statement', 'IREN announced a 1.6 GW, about 2,000-acre Oklahoma campus (2026-02-05) without naming the county', 'P', [['IREN — 1.6 GW data center campus in Oklahoma', 'https://iren.com/resources/news/iren-oklahoma-1-6gw-data-center-campus']]],
        ['Acreage', 'About 2,000 acres on both sides of S Kiowa Lake Rd', 'S', [['KJRH — Commissioners put brakes on incentives for hyperscale data center (2026-06-22)', 'https://www.kjrh.com/news/local-news/commissioners-put-brakes-on-incentives-for-hyperscale-data-center']]],
        ['Power', 'PSO', 'S', [['KJRH — Commissioners put brakes on incentives for hyperscale data center (2026-06-22)', 'https://www.kjrh.com/news/local-news/commissioners-put-brakes-on-incentives-for-hyperscale-data-center']]],
        ['Water', 'Closed-loop liquid cooling (IREN, as reported)', 'S', [['KJRH — Commissioners put brakes on incentives for hyperscale data center (2026-06-22)', 'https://www.kjrh.com/news/local-news/commissioners-put-brakes-on-incentives-for-hyperscale-data-center']]],
        ['Jobs', '100 permanent jobs (IREN, as reported)', 'S', [['KJRH — Commissioners put brakes on incentives for hyperscale data center (2026-06-22)', 'https://www.kjrh.com/news/local-news/commissioners-put-brakes-on-incentives-for-hyperscale-data-center']]]
      ] },
    { id: 'thunderbird', name: 'Project Thunderbird', place: 'Enid, Garfield County', sw: 'thunderbird', status: 'Three rezonings passed 2026-10-27 (6-1)',
      rows: [
        ['Developer', 'Plainsmen Holdings, LLC', 'S', [['Freedom 96.9 — City Commission passes Project Thunderbird rezoning requests', 'https://www.freedom969.com/local/city-commission-passes-project-thunderbird-rezoning-requests-in-special-meeting'], ['Enid News & Eagle — Enid natives announce data center, power project (2026-09-08)', 'https://www.enidnews.com/news/local_news/enid-natives-announce-local-data-center-power-generation-project/article_0465bc43-e183-4d3a-b602-9afd55ff300e.html']]],
        ['Operator / end customer', 'Not named', 'U', []],
        ['Acreage', 'About 1,652 acres on four campuses', 'S', [['Enid News & Eagle — Enid natives announce data center, power project (2026-09-08)', 'https://www.enidnews.com/news/local_news/enid-natives-announce-local-data-center-power-generation-project/article_0465bc43-e183-4d3a-b602-9afd55ff300e.html']]],
        ['Power', 'Up to 3.3 GW of on-site generation', 'S', [['Enid News & Eagle — Enid natives announce data center, power project (2026-09-08)', 'https://www.enidnews.com/news/local_news/enid-natives-announce-local-data-center-power-generation-project/article_0465bc43-e183-4d3a-b602-9afd55ff300e.html']]],
        ['Water', 'Raw water from the new Kaw Lake pipeline; closed-loop cooling', 'S', [['Enid News & Eagle — Enid natives announce data center, power project (2026-09-08)', 'https://www.enidnews.com/news/local_news/enid-natives-announce-local-data-center-power-generation-project/article_0465bc43-e183-4d3a-b602-9afd55ff300e.html']]]
      ] },
    { id: 'opensky', name: 'Project Open Sky (Cloverleaf)', place: 'Piedmont, Canadian County', sw: 'cloverleaf', status: 'Second reading set for 2026-12-03',
      rows: [
        ['Developer', 'Cloverleaf Infrastructure (the City posts it as the Cloverleaf data center project)', 'P', ['pied_portal']],
        ['Entity of record', 'Cimarron ProjectCo LLC and Cimarron DevCo LLC (applicants)', 'P', ['pied_open']],
        ['Operator / end customer', 'Not named', 'U', []],
        ['Acreage', 'About 633 acres', 'P', ['pied_open']],
        ['Water', 'City water capped at 75,000 gallons a day; no wells', 'P', ['pied_open']],
        ['Power (MW)', 'Not stated in a primary source used here', 'U', []]
      ] },
    { id: 'blepiedmont', name: 'Beltline Energy, BLE Landholdings PUD', place: 'Piedmont, Kingfisher County', sw: 'ble-piedmont', status: 'Second reading set for 2026-12-03',
      rows: [
        ['Developer', 'Beltline Energy (BLE Landholdings, LLC)', 'P', ['pied_portal']],
        ['Acreage', '321.3 acres', 'P', [['City of Piedmont — BLE Landholdings PUD', 'https://www.piedmont-ok.gov/DocumentCenter/View/983/Beltline-PUD-updated']]],
        ['Operator / end customer', 'Not named', 'U', []],
        ['Power (MW)', 'Not stated in a primary source used here', 'U', []]
      ] },
    { id: 'bleokc', name: 'Beltline Energy, Frisco Road', place: 'Oklahoma City, west of Yukon', sw: 'ble-okc', status: 'Rezoned 2026-10-27 (6-3)',
      rows: [
        ['Developer', 'Beltline Energy (BLE Landholdings)', 'S', [['OK Energy Today — data center wins rezoning approval from OKC planning board', 'https://www.okenergytoday.com/2026/01/data-center-wins-rezoning-approval-from-okc-planning-board/']]],
        ['Acreage', '295.5 acres (111.5 at 3025 N Frisco Rd, 184 at 13921 NW 23rd St)', 'S', [['OK Energy Today — data center wins rezoning approval from OKC planning board', 'https://www.okenergytoday.com/2026/01/data-center-wins-rezoning-approval-from-okc-planning-board/']]],
        ['Conditions', 'Water use, electricity and noise conditions, including a 55-decibel limit', 'S', [['News 9 — Council approves rezoning with conditions', 'https://news9.com/data-centers-in-oklahoma/oklahoma-city-council-approves-rezoning-data-center-project'], ['OKC Fox — Council votes 6-3 to rezone', 'https://okcfox.com/news/local/once-in-a-century-development-okc-city-council-votes-6-3-to-rezone-land-for-data-center']]],
        ['Operator / end customer', 'Not named', 'U', []]
      ] },
    { id: 'lambda', name: 'Lambda, MidAmerica Industrial Park', place: 'Pryor area, Mayes County', status: 'Announced (2026-09)',
      rows: [
        ['Operator', 'Lambda (GPU cloud)', 'P', ['lambda_blog']],
        ['Jobs', 'Up to 1,000 construction and 100 permanent jobs; about $500 million in taxes over 10 years (company estimates)', 'P', ['lambda_blog']],
        ['Power', 'GRDA', 'P', ['lambda_blog']],
        ['Acreage / site', 'Not published (the site is not mapped)', 'U', []]
      ] }
  ],
  // Corporate entities: who stands behind each entity of record, and how that is known.
  entities: [
    ['Meta Platforms', 'Atmoss LLC', 'Project Anthem', 'Atmoss LLC is the owner of record and is named the developer by DCD; Meta announced it will operate the data center. No record read states that Meta owns Atmoss.', 'S', ['dcd_atmoss', 'meta_hello', 'sos_atmoss']],
    ['Google', 'Myall, LLC', 'MidAmerica Industrial Park', 'Holds the ODEQ permits for a data center at 4581 Webb St; no record or reputable report read ties it to Google (only tracker sites do, and those are not used).', 'U', ['odeq_myall']],
    ['Google', 'Horizon Development LLC', 'Project Spring', 'Bought the Sand Springs site and is “identified with Google” in news reports; Google has not said so.', 'S', [['KRMG — Project Spring one step closer (2026-08-20)', 'https://krmg.com/2026/08/20/project-spring-is-one-step-closer-for-sand-springs-after-judges-dismissal/'], 'spring_fly']],
    ['Google', 'Google LLC', 'Tulsa County', 'Filed a Data Center Act notice for land bought in Tulsa County on 2026-08-21 (PSO); Google lists a new Tulsa County campus.', 'P', [['Google LLC notice of intent, 2026-10-15', 'https://oklahoma.gov/content/dam/ok/en/occ/documents/pu/data-center-act/notice-of-intent-submissions/2026-10-15-google-tulsa-county.pdf'], 'g_ok']],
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
