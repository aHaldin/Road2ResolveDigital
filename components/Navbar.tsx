"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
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
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleClick(event: MouseEvent) {
      if (!panelRef.current) return;
      if (!panelRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur ${
        isDark ? "border-ink-700/70 bg-ink-900/80" : "border-sand-200 bg-sand-50/80"
      }`}
    >
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:max-w-7xl">
        <a href="/" className={`text-lg font-semibold ${isDark ? "text-sand-50" : "text-ink-900"}`}>
          {BRAND.name}
        </a>
        <div
          className={`hidden items-center gap-4 text-xs font-medium md:flex md:text-sm lg:gap-6 ${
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
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCtaClick}
            className={`rounded-full px-3 py-2 text-xs font-semibold shadow-soft transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600 sm:px-4 sm:text-sm ${
              isDark
                ? "bg-accent-500 text-ink-900 hover:bg-accent-600"
                : "bg-accent-600 text-white hover:bg-accent-700"
            }`}
          >
            {ctaLabel ?? "Get a free content plan"}
          </button>
          <button
            type="button"
            className={`flex items-center justify-center rounded-full p-2 transition md:hidden ${
              isDark ? "text-sand-100 hover:text-sand-50" : "text-ink-700 hover:text-ink-900"
            } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500`}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {isOpen && (
        <div className="md:hidden">
          <div
            id="mobile-menu"
            ref={panelRef}
            className={`border-t px-4 py-4 ${
              isDark ? "border-ink-800/70 bg-ink-900/95 text-sand-100" : "border-sand-200 bg-white text-ink-900"
            }`}
          >
            <div className="flex flex-col gap-3 text-sm font-medium">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="transition hover:text-sand-50"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
