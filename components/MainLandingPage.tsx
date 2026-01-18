"use client";

import { useCallback } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { MAIN_PAGE } from "../lib/constants";
import { THEME } from "../lib/theme";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Reveal from "./Reveal";
import PageLayout from "./PageLayout";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import Card from "./Card";
import HomeLeadForm from "./HomeLeadForm";

export default function MainLandingPage() {
  const handleCtaClick = useCallback(() => {
    const section = document.getElementById("cta");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <PageLayout>
      <Navbar onCtaClick={handleCtaClick} ctaLabel="Request a free content plan" />
      <main>
        <section className="relative overflow-hidden pb-20 pt-12">
          <div className={`${THEME.layout.container} grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]`}>
            <Reveal>
              <h1 className={`${THEME.typography.h1} max-w-2xl font-semibold ${THEME.colors.text}`}>
                <span className="font-[var(--font-fraunces)]">{MAIN_PAGE.heroHeadline}</span>
              </h1>
              <p className={`mt-4 max-w-xl ${THEME.typography.body} ${THEME.colors.muted}`}>
                {MAIN_PAGE.heroSubheadline}
              </p>
              <p className="mt-3 text-sm text-sand-300">{MAIN_PAGE.heroDifferentiator}</p>
              <p className={`mt-4 ${THEME.typography.small} ${THEME.colors.subtle}`}>
                {MAIN_PAGE.heroOutcome}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#how-it-works"
                  className="group inline-flex items-center gap-2 rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-ink-900 shadow-soft transition hover:bg-accent-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
                >
                  {MAIN_PAGE.heroPrimaryCta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#specialisations"
                  className="text-sm font-semibold text-sand-200 transition hover:text-sand-50"
                >
                  {MAIN_PAGE.heroSecondaryCta}
                </a>
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-sand-300">
                {MAIN_PAGE.heroReassurance}
              </p>
            </Reveal>
            <Reveal>
              <Card className="p-6" hoverable={false}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sand-300">
                  Specialist focus
                </p>
                <div className="mt-5 space-y-4 text-sm text-sand-200">
                  {MAIN_PAGE.specialisations.map((sector) => (
                    <div key={sector.name} className="rounded-xl border border-ink-700/70 bg-ink-900/50 p-4">
                      <p className="text-sm font-semibold text-sand-50">{sector.name}</p>
                      <p className="mt-2 text-xs text-sand-300">{sector.description}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </Reveal>
          </div>
          <div className="absolute inset-x-0 bottom-6 flex items-center justify-center">
            <button
              type="button"
              onClick={() => {
                const section = document.getElementById("what-we-do");
                if (section) {
                  section.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="flex flex-col items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-sand-300 transition hover:text-sand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-500"
            >
              Scroll
              <ChevronDown className="scroll-cue h-4 w-4" />
            </button>
          </div>
        </section>

        <Section id="what-we-do" className="border-t border-ink-800">
          <SectionHeading title={MAIN_PAGE.whatWeDoTitle} align="center" />
          <Reveal className="reveal-delay-1">
            <p className={`mt-4 text-center ${THEME.typography.body} ${THEME.colors.muted}`}>
              {MAIN_PAGE.whatWeDoBody}
            </p>
          </Reveal>
          <Reveal className="reveal-delay-2">
            <p className={`mt-4 text-center ${THEME.typography.small} ${THEME.colors.subtle}`}>
              {MAIN_PAGE.whatWeDoAnchor}
            </p>
          </Reveal>
        </Section>

        <Section id="gbp-care" className="border-t border-ink-800">
          <SectionHeading title={MAIN_PAGE.gbpTitle} />
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <Reveal>
                <p className={`${THEME.typography.body} ${THEME.colors.muted}`}>
                  {MAIN_PAGE.gbpIntro[0]}
                </p>
              </Reveal>
              <Reveal className="reveal-delay-1">
                <p className={`mt-4 ${THEME.typography.body} ${THEME.colors.muted}`}>
                  {MAIN_PAGE.gbpIntro[1]}
                </p>
              </Reveal>
              <Reveal className="reveal-delay-2">
                <ul className="mt-6 space-y-2 text-sm text-sand-200">
                  {MAIN_PAGE.gbpIncludes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal className="reveal-delay-2">
                <p className="mt-5 text-sm text-sand-200">{MAIN_PAGE.gbpWho}</p>
              </Reveal>
            </div>
            <Reveal className="reveal-delay-1">
              <Card className="flex h-full flex-col justify-between p-6" hoverable={false}>
                <div>
                  <p className="text-xl font-semibold text-sand-50">{MAIN_PAGE.gbpPrice}</p>
                  <p className="mt-3 text-sm text-sand-200">{MAIN_PAGE.gbpPriceNote}</p>
                </div>
                <a
                  href="#cta"
                  className="mt-6 inline-flex items-center justify-center rounded-full bg-accent-500 px-5 py-2 text-sm font-semibold text-ink-900 shadow-soft transition hover:bg-accent-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
                >
                  {MAIN_PAGE.gbpCta}
                </a>
              </Card>
            </Reveal>
          </div>
        </Section>

        <Section id="specialisations">
          <SectionHeading
            title={MAIN_PAGE.specialisationsTitle}
            subtitle={MAIN_PAGE.specialisationsIntro}
          />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {MAIN_PAGE.specialisations.map((sector) => (
              <Reveal key={sector.name}>
                <a
                  href={sector.href}
                  className="group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-500"
                >
                  <Card className="flex h-full flex-col justify-between p-6">
                    <div>
                      <p className="text-lg font-semibold text-sand-50 transition group-hover:text-white">
                        {sector.name}
                      </p>
                      <p className="mt-3 text-sm text-sand-200">{sector.description}</p>
                      <p className="mt-4 text-xs text-sand-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                        {sector.benefit}
                      </p>
                    </div>
                    <span className="mt-6 text-sm font-semibold text-sand-100 transition group-hover:text-sand-50">
                      {sector.cta}
                    </span>
                  </Card>
                </a>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="why-specialisation" className="border-t border-ink-800">
          <SectionHeading title={MAIN_PAGE.whyTitle} align="center" />
          <Reveal className="reveal-delay-1">
            <p className={`mt-4 text-center ${THEME.typography.body} ${THEME.colors.muted}`}>
              {MAIN_PAGE.whyBody}
            </p>
          </Reveal>
        </Section>

        <Section id="how-it-works">
          <SectionHeading title={MAIN_PAGE.howTitle} />
          <Reveal className="reveal-delay-1">
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {MAIN_PAGE.howSteps.map((step) => (
                <Card key={step} className="p-5" hoverable={false}>
                  <p className="text-sm text-sand-100">{step}</p>
                </Card>
              ))}
            </div>
          </Reveal>
        </Section>

        <Section id="pricing" className="border-t border-ink-800">
          <SectionHeading title={MAIN_PAGE.pricingTitle} />
          <Reveal className="reveal-delay-1">
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {MAIN_PAGE.pricingPlans.map((plan) => (
                <Card key={plan.name} className="flex h-full flex-col p-6">
                  <p className="text-lg font-semibold text-sand-50">{plan.name}</p>
                  <p className="mt-3 text-xl font-semibold text-sand-50">{plan.price}</p>
                  <p className="mt-3 text-sm text-sand-200">{plan.description}</p>
                  <ul className="mt-5 space-y-2 text-sm text-sand-200">
                    {plan.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-sand-300">
                    {MAIN_PAGE.pricingNote}
                  </p>
                </Card>
              ))}
            </div>
          </Reveal>
        </Section>

        <Section id="cta" className="border-t border-ink-800">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <SectionHeading title={MAIN_PAGE.ctaTitle} subtitle={MAIN_PAGE.ctaNote} />
              <Reveal className="reveal-delay-2">
                <a
                  href="#specialisations"
                  className="group mt-6 inline-flex items-center gap-2 rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-ink-900 shadow-soft transition hover:bg-accent-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
                >
                  {MAIN_PAGE.ctaTitle}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Reveal>
            </div>
            <Reveal>
              <Card className="p-0" hoverable={false}>
                <HomeLeadForm />
              </Card>
            </Reveal>
          </div>
        </Section>
      </main>
      <Footer />
    </PageLayout>
  );
}
