/**
 * Shared URL helpers for local dev + GitHub Pages production.
 *
 * API_BASE:
 *   - Local dev: "" (empty) — Vite proxies /api/* to the Express backend
 *     on port 3001, so relative URLs work.
 *   - Production: set VITE_API_URL in the build environment to the deployed
 *     backend origin, e.g. "https://ism-api.example.com". All /api/* calls
 *     are then routed there.
 *
 * assetUrl():
 *   - Prefixes static asset paths (e.g. /images/...) with the Vite base
 *     so they resolve under /ISM/ on GitHub Pages and / locally.
 */

export const API_BASE = (import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "");

/** Build an absolute API URL from an /api/* path. */
export function apiUrl(path) {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_BASE}${path}`;
}

/** Build a static asset URL that works under the configured Vite base. */
export function assetUrl(path) {
  if (!path) return path;
  if (/^(https?:)?\/\//i.test(path) || /^data:/i.test(path)) return path;
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${path.replace(/^\/+/, "")}`;
}
