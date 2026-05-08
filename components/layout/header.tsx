"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/constants";
import { alternateLocalePath, getLocaleFromPath, pathForLocale } from "@/lib/i18n";
import { navItems } from "@/content/profile";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Header() {
  const pathname = usePathname();
  const locale = getLocaleFromPath(pathname);
  const items = navItems[locale];
  const contactLabel = locale === "tr" ? "İletişim" : "Contact";
  const alternatePath = alternateLocalePath(pathname);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/90 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-5">
        <Link href={pathForLocale("/", locale)} className="flex min-w-0 items-center" aria-label={siteConfig.name}>
          <span className="truncate text-base font-semibold tracking-normal text-ink dark:text-cloud sm:text-lg">
            Mehmet Eren Korkmaz
          </span>
        </Link>
        <nav className="hidden flex-1 items-center justify-center gap-1 md:flex" aria-label="Primary navigation">
          {items.map((item) => (
            <Link
              key={item.href}
              href={pathForLocale(item.href, locale)}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted transition hover:bg-ink/5 hover:text-ink dark:hover:bg-white/10 dark:hover:text-cloud"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden rounded-md border border-line bg-surface/70 p-1 sm:flex" aria-label="Language switcher">
            <Link
              href={locale === "tr" ? pathname : alternatePath}
              className={`rounded px-2.5 py-1 text-xs font-semibold ${locale === "tr" ? "bg-ink text-white dark:bg-cloud dark:text-ink" : "text-muted"}`}
            >
              TR
            </Link>
            <Link
              href={locale === "en" ? pathname : alternatePath}
              className={`rounded px-2.5 py-1 text-xs font-semibold ${locale === "en" ? "bg-ink text-white dark:bg-cloud dark:text-ink" : "text-muted"}`}
            >
              EN
            </Link>
          </div>
          <ThemeToggle />
          <Link
            href={pathForLocale("/contact", locale)}
            className="hidden rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-600 dark:bg-cloud dark:text-ink dark:hover:bg-brand-100 sm:inline-flex"
          >
            {contactLabel}
          </Link>
        </div>
      </div>
      <nav className="container-page flex gap-1 overflow-x-auto border-t border-line py-2 md:hidden" aria-label="Mobile navigation">
        <Link
          href={locale === "tr" ? pathname : alternatePath}
          className={`shrink-0 rounded-md px-3 py-2 text-sm font-semibold ${locale === "tr" ? "bg-ink text-white dark:bg-cloud dark:text-ink" : "text-muted"}`}
        >
          TR
        </Link>
        <Link
          href={locale === "en" ? pathname : alternatePath}
          className={`shrink-0 rounded-md px-3 py-2 text-sm font-semibold ${locale === "en" ? "bg-ink text-white dark:bg-cloud dark:text-ink" : "text-muted"}`}
        >
          EN
        </Link>
        {items.map((item) => (
          <Link
            key={item.href}
            href={pathForLocale(item.href, locale)}
            className="shrink-0 rounded-md px-3 py-2 text-sm font-medium text-muted transition hover:bg-ink/5 hover:text-ink dark:hover:bg-white/10 dark:hover:text-cloud"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
