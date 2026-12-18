/** Home sections reachable from the header, in page order. Ids are also the URL hashes. */
export const NAV_SECTIONS = ['work', 'projects', 'experience', 'stack', 'contact'] as const;
export type NavSection = (typeof NAV_SECTIONS)[number];
