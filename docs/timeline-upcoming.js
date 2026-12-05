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
    { id: 'up-2026-12-07-rogers-port', date: '2026-12-07', time: '9:00 am', where: 'Rogers County Courthouse, 200 S. Lynn Riggs Blvd., Claremore',
      title: 'Rogers County commissioners: zoning for 639 acres of Port Authority land',
      text: 'The agenda lists assigning a zoning district to a 639.146-acre tract of the City of Tulsa–Rogers County Port Authority in Sections 13 and 14, T19N R16E (unincorporated land that has no zoning classification; these are Port Authority parcels shown on the map’s Port of Inola layer). The Claremore–Rogers County Metropolitan Area Planning Commission reviewed it on Dec 1 and voted 5-0 to recommend I-4. The agenda does not state an intended use.',
      src: [['Rogers County Board of County Commissioners agenda and packet, Dec 7, 2026', 'https://rogerscounty.org/AgendaCenter/ViewFile/Agenda/_12072026-1425']], tracks: ['region', 'law'] },
    { id: 'up-2026-12-07-rogers-zayo', date: '2026-12-07', time: '9:00 am', where: 'Rogers County Courthouse, 200 S. Lynn Riggs Blvd., Claremore',
      title: 'Rogers County commissioners: Zayo fiber permit on a route ending at 4581 Webb St, Pryor',
      text: 'Utility permit UT-P-26-0105 (valid from Nov 20) lets Zayo Group LLC cross and parallel county roads (17 crossings, 96,725 ft of right-of-way) to pull new cable through its existing conduit and enlarge handholes. Zayo’s route list runs from US-169 near Oologah along county roads, Hwy 20 and Hwy 69A and ends at 4581 Webb St, Pryor, the address where ODEQ’s air permit places the Myall, LLC data center.',
      src: [['Rogers County Board of County Commissioners agenda and packet, Dec 7, 2026 (permit, route list and drawings)', 'https://rogerscounty.org/AgendaCenter/ViewFile/Agenda/_12072026-1425']], tracks: ['infra', 'region'] },
    { id: 'up-2026-12-08-luther', date: '2026-12-08', time: '7:00 pm', where: 'Luther Town Hall, 108 South Main Street, Luther',
      title: 'Luther trustees: extend the data-center moratorium',
      text: 'Item 11 of the amended agenda: an ordinance extending the data-center moratorium beyond Dec 31, 2026, to a date no later than Dec 31, 2027, based on the recommendations of the data center advisory committee.',
      src: [['Town of Luther — Board of Trustees amended agenda, Dec 8, 2026', 'http://townoflutherok.com/wp-content/uploads/2026/12/Updated-BOT-Agenda-12.08.2026.pdf']], tracks: ['region', 'law'] },
    { id: 'up-2027-03-31-moratorium-end', date: '2027-03-31', time: '',
      title: 'Council moratorium on new data centers is set to end on this date',
      text: 'On Dec 2, 2026 the Council extended the March 25, 2026 moratorium (Ord. 25764) through March 31, 2027, preserving existing exemptions and appeals procedures with automatic expiration. The Tulsa Flyer reports it ends sooner if the new data-center zoning rules are officially adopted first.',
      src: [['Tulsa City Council agenda, Dec 2, 2026 (item 7.d)', 'official/CityCouncil/2026-12-02_CC_Regular-5PM-Agenda.pdf'], ['KJRH — Council extends the moratorium', 'https://www.kjrh.com/news/local-news/council-extends-data-center-moratorium-oks-ordinance-that-would-effectively-close-tulsa-petland'], ['Tulsa Flyer — moratorium extension', 'https://tulsaflyer.org/2026/12/02/government/post/tulsa-data-center-moratorium-likely-extension-through-2027/']], tracks: ['anthem'] }
  ]
};
