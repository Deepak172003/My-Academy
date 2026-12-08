const M = '/portal/materials';
const cat = (c) => `/courses?category=${c}`;
const L = (arr, to = M) => arr.map((t) => [t, to]);
// Free learning resources page. Study material opens in the student portal (login needed) until a public library exists.
export const RESOURCE_GROUPS = [
  ['Study materials', 'book', L(['Class 10 sample papers', 'Class 10 study material', 'JEE modules', 'JEE previous-year papers', 'NEET modules', 'NEET previous-year papers', 'NCERT quick notes'])],
  ['Books', 'notes', L(['NEET books', 'IIT JEE books', 'School books (Classes 8–10)'])],
  ['State boards', 'cap', [['CBSE', cat('boards') + '&level=cbse'], ['ICSE', cat('boards') + '&level=icse'], ['Bihar Board', cat('boards') + '&level=bihar'], ['Jharkhand (JAC) Board', cat('boards') + '&level=jac']]],
  ['UG entrance exams', 'atom', [['NEET UG', cat('neet')], ['IIT JEE', cat('jee')]]],
];
