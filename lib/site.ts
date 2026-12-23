/** Absolute site URL. Tolerates a bare hostname (adds https://) and never throws. */
export function siteUrl(): URL {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || "").trim();
  if (raw) {
    const withScheme = /^https?:\/\//i.test(raw) ? raw : `${/^(localhost|127\.)/.test(raw) ? "http" : "https"}://${raw}`;
    try { return new URL(withScheme); } catch {}
  }
  return new URL("http://localhost:3000");
}
