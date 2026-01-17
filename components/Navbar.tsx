"use client";

import { BRAND, NAV_LINKS } from "../lib/constants";

type NavbarProps = {
  onCtaClick: () => void;
  activeLink?: string;
  ctaLabel?: string;
  variant?: "light" | "dark";
};

export default function Navbar({
  onCtaClick,
  activeLink,
  ctaLabel,
  variant = "dark"
}: NavbarProps) {
  const isDark = variant === "dark";

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur ${
        isDark ? "border-ink-700/70 bg-ink-900/80" : "border-sand-200 bg-sand-50/80"
      }`}
    >
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 lg:max-w-7xl">
        <a href="/" className={`text-lg font-semibold ${isDark ? "text-sand-50" : "text-ink-900"}`}>
          {BRAND.name}
        </a>
        <div
          className={`hidden items-center gap-6 text-sm font-medium md:flex ${
            isDark ? "text-sand-200" : "text-ink-700"
          }`}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`transition ${isDark ? "hover:text-sand-50" : "hover:text-ink-900"} ${
                activeLink === item.label
                  ? isDark
                    ? "text-sand-50"
                    : "text-ink-900"
                  : ""
              }`}
            >
              <span
                className={`relative inline-flex items-center ${
                  activeLink === item.label ? "after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:bg-accent-500/70" : ""
                }`}
              >
                {item.label}
              </span>
            </a>
          ))}
        </div>
        <button
          type="button"
          onClick={onCtaClick}
          className={`rounded-full px-4 py-2 text-sm font-semibold shadow-soft transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600 ${
            isDark
              ? "bg-accent-500 text-ink-900 hover:bg-accent-600"
              : "bg-accent-600 text-white hover:bg-accent-700"
          }`}
        >
          {ctaLabel ?? "Get a free content plan"}
        </button>
      </nav>
    </header>
  );
}
