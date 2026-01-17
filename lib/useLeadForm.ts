"use client";

import { useState } from "react";

type LeadFormState = "idle" | "loading" | "success" | "error";

type UseLeadFormOptions<T> = {
  initialValues: T;
  endpoint?: string;
  buildPayload: (values: T) => Record<string, unknown>;
};

export function useLeadForm<T>({
  initialValues,
  endpoint = "/api/leads",
  buildPayload
}: UseLeadFormOptions<T>) {
  const [formData, setFormData] = useState<T>(initialValues);
  const [state, setState] = useState<LeadFormState>("idle");
  const [error, setError] = useState<string>("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setError("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildPayload(formData))
      });

      const result = await response.json();
      if (!response.ok || !result.ok) {
        setState("error");
        setError(result.error || "Submission failed.");
        return;
      }

      setState("success");
      setFormData(initialValues);
    } catch (err) {
      setState("error");
      setError("Submission failed.");
    }
  }

  return { formData, setFormData, state, error, handleSubmit, setState };
}
