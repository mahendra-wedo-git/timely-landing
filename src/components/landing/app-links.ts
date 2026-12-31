const DEFAULT_APP_URL = "https://timely.wedowebapps.com";

export function getTimelyAppUrl(path = ""): string {
  const base = (process.env.NEXT_PUBLIC_APP_URL || DEFAULT_APP_URL).replace(/\/+$/, "");
  if (!path) return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
