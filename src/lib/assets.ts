/**
 * Prepends NEXT_PUBLIC_BASE_PATH for static assets when deployed under a
 * repository subpath (e.g. https://<user>.github.io/the-creative-shelter/).
 */
export function withBasePath(path: string): string {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (!path.startsWith("/")) return `${basePath}/${path}`;
  return `${basePath}${path}`;
}
