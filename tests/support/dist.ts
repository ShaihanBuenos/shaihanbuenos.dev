// The two builds `npm test` leaves for the tests to read.
const root = new URL("../..", import.meta.url).pathname;

// The site as it goes to the visitors, with the content of the repo.
export const DIST = `${root}dist`;

// The same site with the example texts, which are only in the tests: what
// there is to say about a text is tested on them.
export const DIST_WITH_TEXTS = `${root}dist-with-texts`;
