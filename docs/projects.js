// Shared project registry for the map's project groups and the timeline's filters.
// Add a project here once: the map gets a group (if map !== false) and the timeline gets a Projects chip.
//   id      group / chip key          name   full name          short  label on the map at low zoom
//   color   group colour              match  regex (source string, case-insensitive) used to file timeline entries
//   map     false = timeline only (no map group)
// Topics: the timeline's second filter row. `tracks` maps the older per-entry tracks; `match` adds keyword rules.
window.PROJECTS = {
  groups: [
    { id: 'anthem',     name: 'Project Anthem — Meta / Atmoss LLC', short: 'Project Anthem', color: '#ff375f',
      match: 'Anthem|Atmoss|\\bMeta\\b|Fortis|Gatusi|Fair Oaks West|IDP 197415' },
    { id: 'mpd',        name: 'MPD-6 / Robson Ranch', short: 'MPD-6', color: '#ffd60a',
      match: 'MPD-6|Fair Oaks|Robson|Z-7851|Amethyst|PartnerTulsa' },
    { id: 'inola',      name: 'Inola smelter / Tulsa Port of Inola', short: 'Port of Inola', color: '#a2845e',
      match: 'Inola|smelter|Guava|Century Aluminum|\\bEGA\\b|Primary Aluminum' },
    { id: 'maip',       name: 'MidAmerica Industrial Park (Pryor) — Google, Lambda, GRDA', short: 'MidAmerica Industrial Park', color: '#34c759',
      match: 'Pryor|MidAmerica|Mid-America|Lambda|Myall|Chouteau|Grand River Energy Center' },
    { id: 'clydesdale', name: 'Project Clydesdale (Tulsa County)', short: 'Project Clydesdale', color: '#0a84ff',
      match: 'Clydesdale|Beale|Blue Owl|Owasso' },
    { id: 'mustang',    name: 'Project Mustang (Claremore)', short: 'Project Mustang', color: '#5e5ce6',
      match: 'Mustang|Claremore' },
    { id: 'spring',     name: 'Project Spring (Sand Springs)', short: 'Project Spring', color: '#30b0c7',
      match: 'Project Spring|Sand Springs|Horizon (Land )?Development|Osage County' },
    { id: 'coresci',    name: 'Core Scientific (Port of Muskogee)', short: 'Core Scientific', color: '#ff9f0a',
      match: 'Core Scientific' },
    { id: 'muskconf',   name: 'Springboard data center — Acacia House Group LLC (Council Hill, Muskogee Co.)', short: 'Springboard (Council Hill)', color: '#ff2d55',
      match: 'Confidential data center|Springboard|Acacia House' },
    { id: 'okc',        name: 'Oklahoma City data centers', short: 'OKC data centers', color: '#bf5af2',
      match: '7725|SE 67th|2040 Energy|Reno 1' },
    { id: 'statewide',  name: 'Oklahoma data centers — statewide (operating, planned, proposed)', short: '', color: '#64d2ff',
      match: 'Cloverleaf|Open Sky|Beltline|BLE Landholdings|IREN|Project Emerald|Aligned Data|Thunderbird|Plainsmen|Chickasha|CloudBurst|Cerebras|TierPoint|TulsaConnect|American Tower|Polaris|Host Digital|Fluidstack|Okmulgee|Jericho|Oklahoma AI Ventures|Northern Data|Stillwater|Pawhuska|Luther Horizon' },
    { id: 'infra',      name: 'Shared infrastructure — power lines, roads, sewer & water', short: '', color: '#8e8e93',
      match: 'S 193rd|193rd|273rd|Spunky Creek|Main Stem|TMUA-W|waterline|GRDA 161|Catoosa substation|Hidden Meadows|Settler' },
    { id: 'other',      name: 'Statewide & other places', short: '', color: '#6b6a65', map: false, match: '' }
  ],
  topics: [
    { id: 'land',   name: 'Zoning & land',        tracks: [], match: 'zoning|rezon|\\bMPD\\b|\\bZ-\\d{4}|ZCA|plat|PUD|annex|deed|buys|bought|purchase|acres|TMAPC|land|withdrawn' },
    { id: 'money',  name: 'Incentives & money',   tracks: ['money'], match: 'incentive|tax|increment|TIF|PILOT|\\$\\d|Local Development Act|LDA' },
    { id: 'power',  name: 'Power',                tracks: ['power'], match: 'substation|kV|transmission|PSO|GRDA|\\bMW\\b|power|electric' },
    { id: 'water',  name: 'Water & sewer',        tracks: [], match: 'water|sewer|wastewater|TMUA|OWRB|groundwater|cooling' },
    { id: 'roads',  name: 'Roads',                tracks: [], match: 'road|street|signal|roundabout|bridge|turnpike|ODOT|widening|right-of-way' },
    { id: 'build',  name: 'Construction',         tracks: [], match: 'construction|groundbreaking|breaks ground|clearing|building permit|site prep|stormwater' },
    { id: 'env',    name: 'Environment & permits', tracks: ['env'], match: 'ODEQ|DEQ|stormwater|air permit|PSD|emission|wetland|Army Corps|contamination' },
    { id: 'law',    name: 'Law & policy',         tracks: ['law'], match: 'moratorium|\\bHB \\d|\\bSB \\d|\\bAct\\b|lawsuit|sues|Attorney General|court|ordinance|recall|City Council|Commission|appoint|re-evaluat|notice' },
    { id: 'company', name: 'Companies & announcements', tracks: [], match: 'announce|joint venture|end customer|confirmed|acquir|\\bGoogle\\b|\\bMeta\\b|Lambda|Beale|\\bEGA\\b|Core Scientific' }
  ],
  // Companies: the timeline's "Companies" filter row and the map's "Company" selector.
  //   groups  whole project groups that belong to the company; match  keyword rule (timeline text; on the map, the
  //   name / operator / owner / project fields of items). A company is tied to a project here ONLY where a record, an
  //   official statement or the company itself says so (`basis`, shown under the selector). Unconfirmed ties (e.g. the
  //   end customer of Project Mustang) are NOT listed.
  companies: [
    { id: 'beale', name: 'Beale Infrastructure', role: 'developer', groups: ['clydesdale', 'mustang'], match: 'Beale|Bealle',
      basis: 'Beale Infrastructure lists Tulsa County (Project Clydesdale) and Claremore (Project Mustang) on its own site. Mustang’s end customer is not named.' },
    { id: 'google', name: 'Google', role: 'operator / end customer', groups: ['clydesdale'], match: '\\bGoogle\\b',
      basis: 'Google lists an operating site in Pryor and new campuses in development in Tulsa County, Muskogee County and Stillwater; news reports name it as Project Clydesdale’s end customer. The Pryor land and permits are in the name of Myall, LLC, which no record ties to Google, so they are not shown here.' },
    { id: 'myall', name: 'Myall, LLC', role: 'permit holder, MidAmerica', groups: [], match: 'Myall',
      basis: 'Holds the ODEQ air and stormwater permits for a data center at 4581 Webb St, MidAmerica Industrial Park; the permits do not name its owner.' },
    { id: 'meta', name: 'Meta / Atmoss LLC', role: 'operator / owner of record', groups: ['anthem'], match: '\\bMeta\\b|Atmoss',
      basis: 'Meta announced it will operate the east Tulsa data center (Project Anthem); Atmoss LLC is the owner of record of the tract.' },
    { id: 'coresci', name: 'Core Scientific', role: 'developer / operator', groups: ['coresci'], match: 'Core Scientific|CoreWeave|Polaris',
      basis: 'Company releases: the Port of Muskogee campus (for CoreWeave) and the agreement to buy Polaris DS.' },
    { id: 'cloverleaf', name: 'Cloverleaf Infrastructure', role: 'developer', groups: [], match: 'Cloverleaf|Cimarron (ProjectCo|DevCo)|Open Sky',
      basis: 'Project Open Sky, Piedmont (the City posts it as the Cloverleaf PUD; applicant Cimarron ProjectCo / DevCo LLC).' },
    { id: 'beltline', name: 'Beltline Energy / BLE Landholdings', role: 'developer', groups: [], match: 'Beltline|BLE Land',
      basis: 'The Piedmont PUD (BLE Landholdings, LLC), the Oklahoma City Frisco Road site and Luther Horizon Technology Park (project site).' },
    { id: 'iren', name: 'IREN', role: 'developer / operator', groups: [], match: '\\bIREN\\b|Emerald Project',
      basis: 'IREN announced a 1.6 GW Oklahoma campus and is the applicant for Project Emerald, Pittsburg County (KJRH).' },
    { id: 'plainsmen', name: 'Plainsmen Holdings', role: 'developer', groups: [], match: 'Plainsm[ae]n|Thunderbird',
      basis: 'Project Thunderbird, Enid.' },
    { id: 'acacia', name: 'Acacia House Group LLC', role: 'developer (project plan)', groups: [], match: 'Acacia House|Springboard',
      basis: 'Named in Muskogee County’s Springboard project plan, acting for an operator the plan does not name.' },
    { id: 'lambda', name: 'Lambda', role: 'operator', groups: [], match: '\\bLambda\\b',
      basis: 'Announced a data center at MidAmerica Industrial Park; the exact site is not published, so nothing is shown on the map (timeline only).' },
    { id: 'aligned', name: 'Aligned Data Centers', role: 'developer / operator', groups: [], match: '\\bAligned\\b',
      basis: 'Land near Amber, Grady County (News 9).' },
    { id: 'fluidstack', name: 'Fluidstack', role: 'developer / operator', groups: [], match: 'Fluidstack',
      basis: 'Okmulgee County (news reports); the site is not mapped (timeline only).' },
    { id: 'tierpoint', name: 'TierPoint', role: 'operator', groups: [], match: 'TierPoint', basis: 'Operating data centers in Tulsa and Oklahoma City.' },
    { id: 'cloudburst', name: 'CloudBurst', role: 'developer / operator', groups: [], match: 'CloudBurst', basis: 'Oklahoma City campus (operator).' },
    { id: 'opa', name: 'Oklahoma Primary Aluminum (EGA / Century Aluminum)', role: 'developer (smelter)', groups: [], match: 'Oklahoma Primary Aluminum|Century Aluminum|\\bEGA\\b',
      basis: 'The proposed aluminum smelter at the Tulsa Port of Inola.' }
  ]
};
