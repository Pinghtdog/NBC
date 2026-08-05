/**
 * Helper to resolve asset URLs dynamically for GitHub Pages and local Vite dev server
 */
export function getAssetPath(path: string): string {
  // Strip leading slash if present
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const baseUrl = import.meta.env.BASE_URL || './';
  
  // Ensure trailing slash on base URL if needed
  const formattedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${formattedBase}${cleanPath}`;
}
