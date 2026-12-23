const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Adds the GitHub Pages base path to a root-relative link such as "/glossary/". */
export function url(path: string): string {
  return path.startsWith('/') ? `${base}${path}` : path;
}
