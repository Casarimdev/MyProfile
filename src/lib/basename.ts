/** Router basename derived from Vite's base (/MyProfile/ in production, / in tests). */
export const BASENAME = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';
