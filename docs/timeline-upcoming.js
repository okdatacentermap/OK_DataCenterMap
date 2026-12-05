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
    { id: 'up-2027-03-31-moratorium-end', date: '2027-03-31', time: '',
      title: 'Council moratorium on new data centers is set to end on this date',
      text: 'On Dec 2, 2026 the Council extended the March 25, 2026 moratorium (Ord. 25764) through March 31, 2027, preserving existing exemptions and appeals procedures with automatic expiration. The Tulsa Flyer reports it ends sooner if the new data-center zoning rules are officially adopted first.',
      src: [['Tulsa City Council agenda, Dec 2, 2026 (item 7.d)', 'official/CityCouncil/2026-12-02_CC_Regular-5PM-Agenda.pdf'], ['KJRH — Council extends the moratorium', 'https://www.kjrh.com/news/local-news/council-extends-data-center-moratorium-oks-ordinance-that-would-effectively-close-tulsa-petland'], ['Tulsa Flyer — moratorium extension', 'https://tulsaflyer.org/2026/12/02/government/post/tulsa-data-center-moratorium-likely-extension-through-2027/']], tracks: ['anthem'] }
  ]
};
