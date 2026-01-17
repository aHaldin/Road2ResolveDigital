import { THEME } from "../lib/theme";
import { cn } from "../lib/utils";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
};

export default function Card({ children, className, hoverable = true }: CardProps) {
  return (
    <div
      className={cn(
        `${THEME.radius.card} ${THEME.colors.border} border ${THEME.colors.surface} ${THEME.shadow.card}`,
        hoverable &&
          "transition-transform duration-300 hover:-translate-y-1 hover:border-accent-500/40",
        className
      )}
    >
      {children}
    </div>
  );
}
