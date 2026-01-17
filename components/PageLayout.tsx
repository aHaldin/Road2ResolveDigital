import { THEME } from "../lib/theme";

type PageLayoutProps = {
  children: React.ReactNode;
  calmGlow?: boolean;
};

export default function PageLayout({ children, calmGlow }: PageLayoutProps) {
  return (
    <div className={`relative min-h-screen ${THEME.colors.background} ${THEME.colors.text}`}>
      <div
        className={`pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(36,176,160,0.22),_transparent_65%)] blur-3xl ${
          calmGlow ? "page-glow-calm" : "page-glow"
        }`}
      />
      {children}
    </div>
  );
}
