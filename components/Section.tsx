import { THEME } from "../lib/theme";

type SectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  tight?: boolean;
};

export default function Section({ id, children, className = "", tight }: SectionProps) {
  return (
    <section id={id} className={`${tight ? THEME.layout.sectionTight : THEME.layout.section} ${className}`}>
      <div className={THEME.layout.container}>{children}</div>
    </section>
  );
}
