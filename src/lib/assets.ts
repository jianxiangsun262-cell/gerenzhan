/**
 * Resolve a public asset against Vite's configured base path.
 * Keeps local development at `/` and GitHub Pages under `/gerenzhan/`.
 */
export function withBase(path: string): string {
  if (!path || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path)) return path
  const base = ((import.meta.env.BASE_URL as string | undefined) || '/').replace(/\/$/, '')
  return `${base}/${path.replace(/^\//, '')}`
}
