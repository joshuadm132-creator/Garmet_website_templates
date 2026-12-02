
"use client";

import { useState } from "react";
import Link from "next/link";
import type { DesignConfig, DesignId } from "@/config/site";

type Props = {
  config: DesignConfig;
  variant: DesignId;
};

export default function SiteNavigation({ config, variant }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  const styles = {
    boutique: {
      header: "bg-[#F8F6F1] text-[#24231F]",
      logo: "font-serif tracking-[0.16em]",
      link: "hover:text-[#98775B]",
      button: "bg-[#24231F] text-white hover:bg-[#98775B]",
    },
    studio: {
      header: "bg-[#EDE7DC] text-[#38342E]",
      logo: "font-serif tracking-tight",
      link: "hover:text-[#A16C4D]",
      button: "bg-[#A16C4D] text-white hover:bg-[#80543B]",
    },
    apparel: {
      header: "bg-[#202925] text-white",
      logo: "font-sans font-bold tracking-[0.12em]",
      link: "text-white/75 hover:text-white",
      button: "bg-[#B6C6AE] text-[#202925] hover:bg-white",
    },
  }[variant];

  return (
    <header className={`relative z-50 ${styles.header}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link
          href={`/preview/${variant}`}
          className={`text-lg font-bold ${styles.logo}`}
        >
          {config.brand}
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {config.navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-sm transition-colors ${styles.link}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={config.primaryAction.href}
          className={`hidden px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors md:inline-block ${styles.button}`}
        >
          {config.primaryAction.label}
        </a>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl md:hidden"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <nav className="absolute left-0 top-full flex w-full flex-col border-t border-current/10 bg-inherit px-6 py-5 shadow-lg md:hidden">
          {config.navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`border-b border-current/10 py-4 text-sm ${styles.link}`}
            >
              {item.label}
            </a>
          ))}

          <a
            href={config.primaryAction.href}
            onClick={() => setMenuOpen(false)}
            className={`mt-5 px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider ${styles.button}`}
          >
            {config.primaryAction.label}
          </a>
        </nav>
      )}
    </header>
  );
}
