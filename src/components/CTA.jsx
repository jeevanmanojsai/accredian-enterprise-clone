"use client";

import { useState } from "react";

const initialState = {
  name: "",
  email: "",
};

export default function CTA() {
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to submit your request.");
      }

      setFormData(initialState);
      setStatus({
        type: "success",
        message: "Thanks. Our enterprise team will reach out shortly.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  return (
    <section id="cta" className="px-6 py-20 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 rounded-[2rem] bg-blue-700 px-8 py-10 text-white shadow-2xl shadow-blue-950/20 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">
            Book a strategy session
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Build a learning engine that feels premium from day one.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-50">
            Tell us about your team and we will map the right rollout for onboarding,
            certification, and partner enablement.
          </p>
          <div className="mt-8 grid gap-4 text-sm text-blue-50 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
              Faster launches with guided implementation
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
              Executive visibility into learner performance
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-[1.75rem] bg-white p-6 text-slate-950 shadow-xl"
        >
          <div className="grid gap-4">
            <label className="grid gap-2">
              <span className="text-sm font-semibold text-slate-700">Name</span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Alex Morgan"
                autoComplete="name"
                required
                className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-black outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <label className="grid gap-2">
              <span className="text-sm font-semibold text-slate-700">Work email</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="alex@company.com"
                autoComplete="email"
                required
                className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-black outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-12 items-center justify-center rounded-xl bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Submitting..." : "Request demo"}
            </button>
          </div>

          <p
            className={`mt-4 min-h-6 text-sm ${
              status.type === "error" ? "text-rose-600" : "text-emerald-600"
            }`}
            aria-live="polite"
          >
            {status.message}
          </p>
        </form>
      </div>
    </section>
  );
}
