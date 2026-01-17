import { BRAND } from "../lib/constants";

type FooterProps = {
  note?: string;
  variant?: "dark" | "light";
};

const footerLinks = [
  { label: "Healthcare", href: "/healthcare" },
  { label: "Professional services", href: "/professional-services" },
  { label: "Wellness", href: "/wellness" }
];

export default function Footer({ note, variant = "dark" }: FooterProps) {
  const isDark = variant === "dark";

  return (
    <footer className={isDark ? "border-t border-ink-800/70 bg-ink-900" : "border-t border-sand-200 bg-white"}>
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-12 md:grid-cols-3 lg:max-w-7xl">
        <div>
          <p className={`text-lg font-semibold ${isDark ? "text-sand-50" : "text-ink-900"}`}>
            {BRAND.name}
          </p>
          <p className={`mt-2 text-sm ${isDark ? "text-sand-200" : "text-ink-700"}`}>
            {BRAND.tagline}
          </p>
          {note && (
            <p className={`mt-4 text-xs ${isDark ? "text-sand-300" : "text-ink-600"}`}>{note}</p>
          )}
        </div>
        <div>
          <p className={`text-sm font-semibold ${isDark ? "text-sand-50" : "text-ink-900"}`}>
            Specialist sectors
          </p>
          <ul className={`mt-2 space-y-2 text-sm ${isDark ? "text-sand-200" : "text-ink-700"}`}>
            {footerLinks.map((item) => (
              <li key={item.label}>
                <a href={item.href} className={isDark ? "hover:text-sand-50" : "hover:text-ink-900"}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={`text-sm font-semibold ${isDark ? "text-sand-50" : "text-ink-900"}`}>Legal</p>
          <ul className={`mt-2 space-y-2 text-sm ${isDark ? "text-sand-200" : "text-ink-700"}`}>
            <li>Privacy (coming soon)</li>
            <li>Terms (coming soon)</li>
          </ul>
        </div>
      </div>
      <div className={isDark ? "border-t border-ink-800/70 py-4 text-center text-xs text-sand-300" : "border-t border-sand-200 py-4 text-center text-xs text-ink-600"}>
        (c) {new Date().getFullYear()} {BRAND.name}. All rights reserved.
      </div>
    </footer>
  );
}
