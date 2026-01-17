import Reveal from "./Reveal";
import Card from "./Card";

type SectorHeroVisualProps = {
  label: string;
};

export default function SectorHeroVisual({ label }: SectorHeroVisualProps) {
  return (
    <Reveal>
      <div className="relative mx-auto w-full max-w-md">
        <div className="absolute -right-10 top-6 h-48 w-48 rounded-full bg-accent-500/15 blur-3xl" />
        <div className="absolute -left-8 bottom-8 h-40 w-40 rounded-full bg-sand-50/10 blur-3xl" />
        <div className="space-y-4">
          <Card className="p-6" hoverable={false}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sand-300">{label}</p>
            <div className="mt-4 space-y-3">
              <div className="h-2 w-4/5 rounded-full bg-sand-50/20" />
              <div className="h-2 w-3/5 rounded-full bg-sand-50/10" />
              <div className="h-2 w-2/5 rounded-full bg-sand-50/10" />
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-ink-700/70 bg-ink-900/60 p-3">
                <div className="h-20 rounded-lg bg-sand-50/10" />
                <p className="mt-3 text-xs text-sand-200">Communication guidance</p>
              </div>
              <div className="rounded-xl border border-ink-700/70 bg-ink-900/60 p-3">
                <div className="h-20 rounded-lg bg-sand-50/10" />
                <p className="mt-3 text-xs text-sand-200">Review workflow</p>
              </div>
            </div>
          </Card>
          <Card className="p-4" hoverable={false}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sand-300">
              Approval focus
            </p>
            <div className="mt-3 h-3 rounded-full bg-sand-50/15" />
            <p className="mt-3 text-xs text-sand-200">
              Nothing goes live without your sign-off.
            </p>
          </Card>
        </div>
      </div>
    </Reveal>
  );
}
