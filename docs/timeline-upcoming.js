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
    { id: 'up-2026-12-08-luther', date: '2026-12-08', time: '7:00 pm', where: 'Luther Town Hall, 108 South Main Street, Luther',
      title: 'Luther trustees: extend the data-center moratorium',
      text: 'Item 11 of the amended agenda: an ordinance extending the data-center moratorium beyond Dec 31, 2026, to a date no later than Dec 31, 2027, based on the recommendations of the data center advisory committee.',
      src: [['Town of Luther — Board of Trustees amended agenda, Dec 8, 2026', 'http://townoflutherok.com/wp-content/uploads/2026/12/Updated-BOT-Agenda-12.08.2026.pdf']], tracks: ['region', 'law'] },
    { id: 'up-2026-12-14-sandsprings', date: '2026-12-14', time: '6:00 pm', where: 'Sand Springs City Council (rescheduled regular meeting)',
      title: 'Sand Springs Council: executive session on the Protect Sand Springs Alliance cases',
      text: 'Item 13A: executive session on economic development at three locations and “for the purpose of discussion related to CV-26-439 and CV-26-509, Protect Sand Springs Alliance, Inc., etc. v. City of Sand Springs, etc.”; item 13C: any action as a result. The Dec 21 regular meeting is cancelled.',
      src: [['City of Sand Springs — City Council agenda and packet, Dec 14, 2026 (item 13)', 'https://www.sandspringsok.gov/AgendaCenter/ViewFile/Agenda/_12142026-2461']], tracks: ['region', 'law'] },
    { id: 'up-2026-12-14-wagoner-persica', date: '2026-12-14', where: 'Wagoner County commissioners',
      title: 'Wagoner County commissioners: Persica Solar case in executive session, then possible action',
      text: 'Item X: executive session with the county’s attorney concerning Case No. CV-25-111, Persica Solar, LLC v. Board of County Commissioners (“the pending litigation and remanded proceedings”); item XII: discussion and possible action on the case. The same two items were on the Nov 30 and Dec 7 agendas; the Nov 23 minutes record no action.',
      src: [['Wagoner County Board of County Commissioners agenda, Dec 14, 2026 (items X and XII)', 'https://wagonercounty.ok.gov/AgendaCenter/ViewFile/Agenda/_12142026-1215'], ['Wagoner County Board of County Commissioners minutes, Nov 23, 2026', 'https://wagonercounty.ok.gov/AgendaCenter/ViewFile/Minutes/_11232026-1211']], tracks: ['power', 'law'] },
    { id: 'up-2026-12-16-zca41-first', date: '2026-12-16', time: '5:00 pm', where: 'Council Chamber, 175 E. 2nd St., Tulsa',
      title: 'Tulsa Council: first reading of the data-center zoning rules (ZCA-41)',
      text: 'Item 6.g: Ordinance ZCA-41 amending Zoning Code chapters 15, 25, 35, 40, 45 and 55 (the Planning Commission voted 8-0-0 to recommend approval). The item is also on the Urban & Economic Development Committee agenda at 10:30 am the same day; the agenda lists a second reading on Jan 13, 2027.',
      src: [['Tulsa City Council agenda, Dec 16, 2026, 5 pm (item 6.g)', 'https://www.cityoftulsa.org/apps/COTDisplayDocument/?DocumentType=Agenda&DocumentIdentifiers=33110'], ['Tulsa City Council — Urban & Economic Development Committee agenda, Dec 16, 2026 (item 7)', 'https://www.cityoftulsa.org/apps/COTDisplayDocument/?DocumentType=Agenda&DocumentIdentifiers=33113']], tracks: ['anthem', 'law'] },
    { id: 'up-2027-03-31-moratorium-end', date: '2027-03-31', time: '',
      title: 'Council moratorium on new data centers is set to end on this date',
      text: 'On Dec 2, 2026 the Council extended the March 25, 2026 moratorium (Ord. 25764) through March 31, 2027, preserving existing exemptions and appeals procedures with automatic expiration. The Tulsa Flyer reports it ends sooner if the new data-center zoning rules are officially adopted first.',
      src: [['Tulsa City Council agenda, Dec 2, 2026 (item 7.d)', 'official/CityCouncil/2026-12-02_CC_Regular-5PM-Agenda.pdf'], ['KJRH — Council extends the moratorium', 'https://www.kjrh.com/news/local-news/council-extends-data-center-moratorium-oks-ordinance-that-would-effectively-close-tulsa-petland'], ['Tulsa Flyer — moratorium extension', 'https://tulsaflyer.org/2026/12/02/government/post/tulsa-data-center-moratorium-likely-extension-through-2027/']], tracks: ['anthem'] }
  ]
};
