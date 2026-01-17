"use client";

import { useCallback } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Reveal from "./Reveal";
import SectorHeroVisual from "./SectorHeroVisual";
import SectorContactForm from "./SectorContactForm";
import PageLayout from "./PageLayout";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import Card from "./Card";
import { THEME } from "../lib/theme";

type SectorData = {
  slug: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroCta: string;
  heroTrustCue?: string;
  heroOutcome: string;
  whoTitle: string;
  whoItems: string[];
  problemTitle: string;
  problemItems: string[];
  solutionTitle: string;
  solutionBody: string;
  includedTitle: string;
  includedItems: string[];
  differenceTitle: string;
  differenceBody: string;
  pricingTitle: string;
  pricingPrice: string;
  pricingNote: string;
  pricingClarification?: string;
  pricingBullets?: string[];
  contactTitle: string;
  contactIntro: string;
  formLabels: {
    name: string;
    business: string;
    email: string;
    phone: string;
    businessType: string;
    currentComms: string;
    submit: string;
  };
};

type SectorPageProps = {
  sector: SectorData;
  activeLink: string;
};

export default function SectorPage({ sector, activeLink }: SectorPageProps) {
  const handleCtaClick = useCallback(() => {
    const section = document.getElementById("sector-contact");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <PageLayout calmGlow={sector.slug === "healthcare"}>
      <Navbar onCtaClick={handleCtaClick} ctaLabel={sector.heroCta} activeLink={activeLink} variant="dark" />
      <main>
        <section className="relative overflow-hidden pb-16 pt-12">
          <div className={`${THEME.layout.container} grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]`}>
            <Reveal>
              <h1 className={`${THEME.typography.h1} max-w-2xl font-semibold ${THEME.colors.text}`}>
                <span className="font-[var(--font-fraunces)]">{sector.heroHeadline}</span>
              </h1>
              <p className={`mt-4 max-w-xl ${THEME.typography.body} ${THEME.colors.muted}`}>
                {sector.heroSubheadline}
              </p>
              <p className={`mt-4 ${THEME.typography.small} ${THEME.colors.subtle}`}>
                {sector.heroOutcome}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleCtaClick}
                  className="group inline-flex items-center gap-2 rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-ink-900 shadow-soft transition hover:bg-accent-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
                >
                  {sector.heroCta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <a href="#sector-pricing" className="text-sm font-semibold text-sand-200 transition hover:text-sand-50">
                  View pricing
                </a>
              </div>
              {sector.heroTrustCue && (
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-sand-300">
                  {sector.heroTrustCue}
                </p>
              )}
            </Reveal>
            <SectorHeroVisual label={sector.solutionTitle} />
          </div>
        </section>

        <Section className="border-t border-ink-800">
          <SectionHeading title={sector.whoTitle} />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {sector.whoItems.map((item) => (
              <Reveal key={item}>
                <Card className="p-5" hoverable={false}>
                  <p className="text-sm text-sand-100">{item}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section className="bg-ink-800/40">
          <SectionHeading title={sector.problemTitle} />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {sector.problemItems.map((item) => (
              <Reveal key={item}>
                <Card className="p-5" hoverable={false}>
                  <p className="text-sm text-sand-100">{item}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section>
          <SectionHeading title={sector.solutionTitle} subtitle={sector.solutionBody} />
        </Section>

        <Section className="border-t border-ink-800">
          <SectionHeading title={sector.includedTitle} />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {sector.includedItems.map((item) => (
              <Reveal key={item}>
                <Card className="p-5" hoverable={false}>
                  <div className="flex items-start gap-3 text-sm text-sand-100">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-accent-500" />
                    <span>{item}</span>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section className="bg-ink-800/40">
          <div className="mx-auto w-full max-w-5xl text-center">
            <Card
              className={`px-6 py-10 ${sector.slug === "healthcare" ? "border-accent-500/20" : ""}`}
              hoverable={false}
            >
              <SectionHeading title={sector.differenceTitle} align="center" />
              <Reveal className="reveal-delay-1">
                <p className={`mt-4 ${THEME.typography.body} ${THEME.colors.muted}`}>
                  {sector.differenceBody}
                </p>
              </Reveal>
            </Card>
          </div>
        </Section>

        <Section id="sector-pricing" className="border-t border-ink-800">
          <SectionHeading title={sector.pricingTitle} />
          <Reveal className="reveal-delay-1">
            <Card className="p-8" hoverable={false}>
              <p className="text-2xl font-semibold text-sand-50">{sector.pricingPrice}</p>
              <p className="mt-3 text-sm text-sand-200">{sector.pricingNote}</p>
              {sector.pricingBullets && (
                <ul className="mt-4 space-y-2 text-sm text-sand-200">
                  {sector.pricingBullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {sector.pricingClarification && (
                <p className="mt-4 text-sm text-sand-200">{sector.pricingClarification}</p>
              )}
            </Card>
          </Reveal>
        </Section>

        <Section id="sector-contact">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <SectionHeading title={sector.contactTitle} subtitle={sector.contactIntro} />
            </div>
            <Reveal>
              <Card className="p-0" hoverable={false}>
                <SectorContactForm
                  sector={sector.slug}
                  sourcePage={`/${sector.slug}`}
                  labels={sector.formLabels}
                />
              </Card>
            </Reveal>
          </div>
        </Section>
      </main>
      <Footer variant="dark" />
    </PageLayout>
  );
}
