"use client";

import { useLeadForm } from "../lib/useLeadForm";

type SectorContactFormProps = {
  sector: string;
  sourcePage: string;
  labels: {
    name: string;
    business: string;
    email: string;
    phone: string;
    businessType: string;
    currentComms: string;
    submit: string;
  };
};

export default function SectorContactForm({ sector, sourcePage, labels }: SectorContactFormProps) {
  const { formData, setFormData, state, error, handleSubmit, setState } = useLeadForm({
    initialValues: {
      name: "",
      business: "",
      email: "",
      phone: "",
      businessType: "",
      currentComms: "",
      hp: ""
    },
    buildPayload: (values) => ({
      name: values.name,
      email: values.email,
      phone: values.phone,
      businessName: values.business,
      practiceName: values.business,
      typeOfBusiness: values.businessType,
      typeOfPractice: values.businessType,
      message: values.currentComms,
      sector,
      sourcePage,
      hp: values.hp
    })
  });

  if (state === "success") {
    return (
      <div className="rounded-2xl border border-ink-700/70 bg-ink-900/60 p-6 shadow-[0_20px_45px_rgba(6,10,20,0.4)]">
        <p className="text-lg font-semibold text-sand-50">
          Thanks - we'll send your free content plan shortly.
        </p>
        <p className="mt-2 text-sm text-sand-200">
          We will review your request and respond with a calm, tailored plan.
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="mt-4 rounded-full border border-sand-50/20 px-4 py-2 text-sm font-semibold text-sand-100 transition hover:border-accent-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-ink-700/70 bg-ink-900/60 p-6 shadow-[0_20px_45px_rgba(6,10,20,0.4)]">
      <input
        type="text"
        name="hp"
        value={formData.hp}
        onChange={(event) => setFormData({ ...formData, hp: event.target.value })}
        className="sr-only"
        tabIndex={-1}
        autoComplete="off"
      />
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm font-semibold text-sand-200">
          {labels.name}
          <input
            required
            value={formData.name}
            onChange={(event) => setFormData({ ...formData, name: event.target.value })}
            className="mt-2 w-full rounded-xl border border-ink-700/70 bg-ink-950/70 px-3 py-2 text-sm text-sand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
            type="text"
            placeholder="Your name"
          />
        </label>
        <label className="text-sm font-semibold text-sand-200">
          {labels.business}
          <input
            required
            value={formData.business}
            onChange={(event) => setFormData({ ...formData, business: event.target.value })}
            className="mt-2 w-full rounded-xl border border-ink-700/70 bg-ink-950/70 px-3 py-2 text-sm text-sand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
            type="text"
            placeholder={labels.business}
          />
        </label>
        <label className="text-sm font-semibold text-sand-200">
          {labels.email}
          <input
            required
            value={formData.email}
            onChange={(event) => setFormData({ ...formData, email: event.target.value })}
            className="mt-2 w-full rounded-xl border border-ink-700/70 bg-ink-950/70 px-3 py-2 text-sm text-sand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
            type="email"
            placeholder="you@business.co.uk"
          />
        </label>
        <label className="text-sm font-semibold text-sand-200">
          {labels.phone}
          <input
            value={formData.phone}
            onChange={(event) => setFormData({ ...formData, phone: event.target.value })}
            className="mt-2 w-full rounded-xl border border-ink-700/70 bg-ink-950/70 px-3 py-2 text-sm text-sand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
            type="tel"
            placeholder="07..."
          />
        </label>
      </div>
      <label className="mt-4 block text-sm font-semibold text-sand-200">
        {labels.businessType}
        <input
          required
          value={formData.businessType}
          onChange={(event) => setFormData({ ...formData, businessType: event.target.value })}
          className="mt-2 w-full rounded-xl border border-ink-700/70 bg-ink-950/70 px-3 py-2 text-sm text-sand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
          type="text"
          placeholder={labels.businessType}
        />
      </label>
      <label className="mt-4 block text-sm font-semibold text-sand-200">
        {labels.currentComms}
        <textarea
          required={false}
          value={formData.currentComms}
          onChange={(event) => setFormData({ ...formData, currentComms: event.target.value })}
          className="mt-2 min-h-[120px] w-full rounded-xl border border-ink-700/70 bg-ink-950/70 px-3 py-2 text-sm text-sand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
          placeholder="Website, email updates, social channels, or other methods."
        />
      </label>
      <button
        type="submit"
        disabled={state === "loading"}
        className="mt-5 w-full rounded-full bg-accent-500 px-4 py-3 text-sm font-semibold text-ink-900 shadow-soft transition hover:bg-accent-600 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
      >
        {state === "loading" ? "Sending..." : labels.submit}
      </button>
      {state === "error" && (
        <p className="mt-3 text-sm text-red-300" aria-live="polite">
          {error}
        </p>
      )}
    </form>
  );
}
