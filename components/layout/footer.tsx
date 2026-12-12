"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Network } from "lucide-react";
import { getLocaleFromPath, pathForLocale } from "@/lib/i18n";
import { navItems } from "@/content/profile";
import { adsenza } from "@/lib/constants";

export function Footer() {
  const pathname = usePathname();
  const locale = getLocaleFromPath(pathname);

  const email = "erenkrkmaz.01@gmail.com";
  const linkedin =
    "https://www.linkedin.com/in/mehmet-eren-korkmaz-b53b75222";

  return (
    <footer className="border-t border-white/10 bg-black text-white">
      <div className="container-page py-7">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-base font-semibold tracking-[-0.02em]">
              Mehmet Eren Korkmaz
            </p>
            <p className="mt-2 text-sm text-white/45">
              Founder of{" "}
              <a href={adsenza.url} target="_blank" rel="noopener" className="text-white/75 underline underline-offset-4 transition hover:text-white">
                Adsenza Agency
              </a>{" "}
              · AI · Software Engineering · Product Growth
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {navItems[locale].map((item) => (
              <Link
                key={item.href}
                href={pathForLocale(item.href, locale)}
                className="text-sm text-white/55 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:border-white/30 hover:bg-white hover:text-black"
            >
              <Mail className="h-4 w-4" />
            </a>

            <Link
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:border-white/30 hover:bg-white hover:text-black"
            >
              <Network className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-5 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Mehmet Eren Korkmaz.{" "}
            {locale === "tr" ? "Tüm hakları saklıdır." : "All rights reserved."}
          </p>

          <p>mehmeterenkorkmaz.com</p>
        </div>
      </div>
    </footer>
  );
}