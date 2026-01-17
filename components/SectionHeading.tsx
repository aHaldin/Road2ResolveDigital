import Reveal from "./Reveal";
import { THEME } from "../lib/theme";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export default function SectionHeading({ title, subtitle, align = "left" }: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center" : "text-left";

  return (
    <div className={alignment}>
      <Reveal>
        <h2 className={`${THEME.typography.h2} font-semibold ${THEME.colors.text}`}>{title}</h2>
      </Reveal>
      {subtitle && (
        <Reveal className="reveal-delay-1">
          <p className={`mt-3 ${THEME.typography.body} ${THEME.colors.muted}`}>{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
