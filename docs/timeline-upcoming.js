// timeline-upcoming.js — scheduled items the project is tracking, shown at the top of the timeline as "Coming up"
// from (today) until (today + windowDays). The page decides by the visitor's own date, so an item appears by itself when it
// comes within the window and drops off after its date: no rebuild or push is needed on the day.
// Facts only: add an item only when an official posted agenda / notice / order states the date (cite it in `src`).
// Once the event has happened, record what occurred as a normal entry in timeline-data.js and delete the item here.
// Fields: id, date 'YYYY-MM-DD', time (text, optional), where (optional), title, text, src [[label, url-or-path]], tracks [...]
//   from: 'YYYY-MM-DD' (optional) earliest day to show it, windowDays here is the default.
window.TIMELINE_UPCOMING = {
  windowDays: 21,
  items: [
    { id: 'up-2026-11-16-persica-bocc', date: '2026-11-16', time: '9:00 am', where: 'Commissioners Meeting Room, North Annex, Wagoner County',
      title: 'County Commissioners: Persica Solar, LLC v. Board of County Commissioners (CV-25-111)',
      text: 'The posted agenda lists an executive session on Case No. CV-25-111, Persica Solar, LLC v. Board of County Commissioners (\u201cpending litigation and remanded proceedings\u201d), followed by open-session discussion and possible action on the case, to include possible appeal.',
      src: [['Wagoner County Commissioners agenda, Nov 16, 2026', 'https://wagonercounty.ok.gov/AgendaCenter/ViewFile/Agenda/_11162026-1205']], tracks: ['power'] },
    { id: 'up-2026-12-02-zca41-hearing', date: '2026-12-02', time: '1:00 pm', where: 'City Council Chamber, 175 E. 2nd St., Tulsa',
      title: 'Planning Commission hearing on the proposed data-center zoning rules (ZCA-41)',
      text: 'The Commission’s Dec 2 agenda lists ZCA-41 as item 8; staff recommend approval with alternative language. The proposal defines three sizes (small up to 20,000 sq ft, medium 20,000–100,000, large over 100,000) and moves data centers out of the low-impact industry category. Large data centers would be allowed in the IM and IH industrial districts, with a 500-foot landscape buffer around the lot and buildings and outdoor equipment set back 1,500 feet from residential and agricultural districts. The alternatives add trees in the buffer, special-exception approval for small data centers in the central business district, and lower parking ratios. After the Commission’s recommendation the amendments go to the City Council.',
      src: [['Staff report, ZCA-41 (Dec 2, 2026)', 'https://tulsaplanning.org/pc/agendas/exhibits/ZCA-41-Staff-Report.pdf'], ['Planning Commission agenda, Dec 2, 2026', 'https://tulsaplanning.org/pc/agendas/2026-12-02-Agenda-Packet.pdf']], tracks: ['anthem'] },
    { id: 'up-2026-11-23-piedmont-council', date: '2026-11-23', time: '6:30 pm', where: 'Piedmont Area Veterans Association, 240 Edmond Road NW, Piedmont',
      title: 'Piedmont Council: data-center rezonings and three initiative petitions',
      text: 'The Council’s posted agenda (notice filed Nov 18) lists first readings of the planned-unit-development rezonings for Cloverleaf’s Project Open Sky (Ordinance 2026-017) and Beltline Energy’s data center (Ordinance 2026-018). After an executive session it also lists three initiative petitions: an 18-month moratorium on large-scale data centers and energy campuses (Ordinance 2026-011), a prohibition (2026-012), and a strict approval process with citizen ratification (2026-013).',
      src: [['Piedmont City Council agenda and packet, Nov 23, 2026', 'https://www.piedmont-ok.gov/AgendaCenter/ViewFile/Agenda/_11232026-623']], tracks: ['region', 'law'] },
    { id: 'up-2026-12-03-piedmont-special', date: '2026-12-03', time: '6:30 pm', where: 'Piedmont City Hall, Council Chambers, 314 Edmond Road NW, Piedmont',
      title: 'Piedmont Council special meeting: data-center rezonings',
      text: 'The notice (posted Dec 1) lists the second reading of Ordinance 2026-017 (Cloverleaf, Project Open Sky) and Ordinance 2026-018 (Beltline Energy, BLE Landholdings), and an item authorizing the City Manager to hire counsel for any funding or development agreements for both.',
      src: [['Piedmont City Council special meeting agenda, Dec 3, 2026', 'https://www.piedmont-ok.gov/AgendaCenter/ViewFile/Agenda/_12032026-624']], tracks: ['region', 'law'] },
    { id: 'up-2027-03-31-moratorium-end', date: '2027-03-31', time: '',
      title: 'Council moratorium on new data centers is set to end on this date',
      text: 'On Dec 2, 2026 the Council extended the March 25, 2026 moratorium (Ord. 25764) through March 31, 2027, preserving existing exemptions and appeals procedures with automatic expiration. The Tulsa Flyer reports it ends sooner if the new data-center zoning rules are officially adopted first.',
      src: [['Tulsa City Council agenda, Dec 2, 2026 (item 7.d)', 'official/CityCouncil/2026-12-02_CC_Regular-5PM-Agenda.pdf'], ['KJRH — Council extends the moratorium', 'https://www.kjrh.com/news/local-news/council-extends-data-center-moratorium-oks-ordinance-that-would-effectively-close-tulsa-petland']], tracks: ['anthem'] }
  ]
};
