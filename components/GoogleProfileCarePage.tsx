"use client";

import { useCallback } from "react";
import { THEME } from "../lib/theme";
import PageLayout from "./PageLayout";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Card from "./Card";
import HomeLeadForm from "./HomeLeadForm";

export default function GoogleProfileCarePage() {
  const handleCtaClick = useCallback(() => {
    const section = document.getElementById("contact");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <PageLayout>
      <Navbar onCtaClick={handleCtaClick} activeLink="Google Profile Care" variant="dark" />
      <main>
        <section className="relative overflow-hidden pb-16 pt-12">
          <div className={`${THEME.layout.container} grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]`}>
            <Reveal>
              <h1 className={`${THEME.typography.h1} max-w-2xl font-semibold ${THEME.colors.text}`}>
                <span className="font-[var(--font-fraunces)]">Google Business Profile Care</span>
              </h1>
              <p className={`mt-4 max-w-2xl ${THEME.typography.body} ${THEME.colors.muted}`}>
                A focused service to keep your Google Business Profile accurate, active, and
                professional for customers who find you on Google or Maps.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleCtaClick}
                  className="inline-flex items-center justify-center rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-ink-900 shadow-soft transition hover:bg-accent-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
                >
                  Get in touch
                </button>
                <a
                  href="#included"
                  className="text-sm font-semibold text-sand-200 transition hover:text-sand-50"
                >
                  What's included
                </a>
              </div>
            </Reveal>
            <Reveal>
              <Card className="p-6" hoverable={false}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sand-300">
                  Profile care summary
                </p>
                <div className="mt-5 space-y-3 text-sm text-sand-200">
                  <p>Regular updates and fresh visuals</p>
                  <p>Review responses that build trust</p>
                  <p>Accurate details customers rely on</p>
                </div>
              </Card>
            </Reveal>
          </div>
        </section>

        <Section id="why-this-matters" className="border-t border-ink-800">
          <SectionHeading title="Why this matters" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              "Most customers check Google before calling",
              "Reviews and freshness build trust",
              "Inaccurate info loses enquiries"
            ].map((item) => (
              <Reveal key={item}>
                <Card className="p-5" hoverable={false}>
                  <p className="text-sm text-sand-100">{item}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="included" className="border-t border-ink-800">
          <SectionHeading title="What's included" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              "Regular Google Posts (1-2 per week)",
              "Review replies (professional and consistent)",
              "Photo uploads and profile freshness",
              "Keeping hours, services and info accurate"
            ].map((item) => (
              <Reveal key={item}>
                <Card className="p-5" hoverable={false}>
                  <p className="text-sm text-sand-100">{item}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="pricing" className="border-t border-ink-800">
          <SectionHeading title="Pricing" />
          <Reveal className="reveal-delay-1">
            <Card className="p-8" hoverable={false}>
              <p className="text-2xl font-semibold text-sand-50">£200 / month</p>
              <p className="mt-3 text-sm text-sand-200">
                Ongoing Google Business Profile care with no long-term contract.
              </p>
              <p className="mt-3 text-sm text-sand-200">Cancel anytime with 30 days' notice.</p>
              <button
                type="button"
                onClick={handleCtaClick}
                className="mt-6 inline-flex items-center justify-center rounded-full bg-accent-500 px-5 py-2 text-sm font-semibold text-ink-900 shadow-soft transition hover:bg-accent-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
              >
                Get in touch
              </button>
            </Card>
          </Reveal>
        </Section>

        <Section id="who-its-for" className="border-t border-ink-800">
          <SectionHeading title="Who it's for" />
          <Reveal className="reveal-delay-1">
            <p className={`mt-4 ${THEME.typography.body} ${THEME.colors.muted}`}>
              Ideal for healthcare, wellbeing, and local service businesses where trust and
              reassurance matter.
            </p>
          </Reveal>
          <Reveal className="reveal-delay-2">
            <ul className="mt-4 space-y-2 text-sm text-sand-200">
              <li>Healthcare, wellbeing, and local service businesses</li>
              <li>Any business that relies on calls and local enquiries</li>
            </ul>
          </Reveal>
        </Section>

        <Section id="faqs" className="border-t border-ink-800">
          <SectionHeading title="FAQs" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              {
                q: "Do you need my Google password?",
                a: "No. You add us as a manager to your Google Business Profile."
              },
              {
                q: "How quickly can you start?",
                a: "Once access is granted, we can begin within a few business days."
              },
              {
                q: "Do you guarantee rankings?",
                a: "No guarantees. We focus on best practice, accuracy, and consistency."
              },
              {
                q: "Can you also handle social media?",
                a: "Yes. This can be added alongside your profile care if needed."
              }
            ].map((item) => (
              <Reveal key={item.q}>
                <Card className="p-5" hoverable={false}>
                  <p className="text-sm font-semibold text-sand-50">{item.q}</p>
                  <p className="mt-2 text-sm text-sand-200">{item.a}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="contact" className="border-t border-ink-800">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <SectionHeading title="Get in touch" />
              <Reveal className="reveal-delay-1">
                <p className={`mt-4 ${THEME.typography.body} ${THEME.colors.muted}`}>
                  Share a few details and we'll confirm the next steps for your Google Business
                  Profile care.
                </p>
              </Reveal>
            </div>
            <Reveal>
              <Card className="p-0" hoverable={false}>
                <HomeLeadForm sector="google-profile-care" sourcePage="/google-profile-care" />
              </Card>
            </Reveal>
          </div>
        </Section>
      </main>
      <Footer variant="dark" />
    </PageLayout>
  );
}
