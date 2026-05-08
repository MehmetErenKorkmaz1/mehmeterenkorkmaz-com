export type Locale = "tr" | "en";

export const locales: Locale[] = ["tr", "en"];

export function isLocale(value: string): value is Locale {
  return value === "tr" || value === "en";
}

export function pathForLocale(path: string, locale: Locale) {
  const cleanPath = path === "" ? "/" : path;
  if (locale === "tr") return cleanPath;
  return cleanPath === "/" ? "/en" : `/en${cleanPath}`;
}

export function alternateLocalePath(pathname: string) {
  if (pathname.startsWith("/blog/")) return "/en/blog";
  if (pathname.startsWith("/en/blog/")) return "/blog";
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.replace(/^\/en/, "") || "/";
  return pathname === "/" ? "/en" : `/en${pathname}`;
}

export function getLocaleFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "tr";
}
