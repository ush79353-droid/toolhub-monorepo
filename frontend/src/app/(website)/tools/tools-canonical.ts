/** Canonical/og path for the tools directory. Page 1 is `/tools`; page 2+ keeps `?page=N`. */
export function toolsCanonicalPath(page: number): string {
  const n = Math.max(1, Math.trunc(page) || 1);
  return n > 1 ? `/tools?page=${n}` : '/tools';
}
