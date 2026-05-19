"use client";

import { useState } from "react";
import Link from "next/link";

type FormData = {
  service: string;
  details: string;
  size: string;
  timeline: string;
  budget: string;
  name: string;
  email: string;
  phone: string;
  postcode: string;
  message: string;
};

const INITIAL: FormData = {
  service: "",
  details: "",
  size: "",
  timeline: "",
  budget: "",
  name: "",
  email: "",
  phone: "",
  postcode: "",
  message: "",
};

const SERVICES = [
  { id: "lawn", label: "Lawn Care & Maintenance", icon: "🌿" },
  { id: "patio", label: "Patio, Decking & Driveways", icon: "🧱" },
  { id: "fencing", label: "Fencing & Boundaries", icon: "🪵" },
  { id: "design", label: "Garden Design & Makeover", icon: "🌳" },
  { id: "multiple", label: "Multiple / Not Sure", icon: "🔧" },
];

const SIZES = [
  { id: "small", label: "Small", sub: "Under 30m²" },
  { id: "medium", label: "Medium", sub: "30m² – 100m²" },
  { id: "large", label: "Large", sub: "100m² – 300m²" },
  { id: "xlarge", label: "Very Large", sub: "300m²+" },
];

const TIMELINES = [
  { id: "asap", label: "As soon as possible" },
  { id: "1-3mo", label: "Within 1–3 months" },
  { id: "3-6mo", label: "3–6 months" },
  { id: "flexible", label: "I'm flexible" },
];

const BUDGETS = [
  { id: "under1k", label: "Under £1,000" },
  { id: "1-3k", label: "£1,000 – £3,000" },
  { id: "3-7k", label: "£3,000 – £7,000" },
  { id: "7k+", label: "£7,000+" },
  { id: "unsure", label: "Not sure yet" },
];

const STEPS = [
  { label: "Service", title: "What can we help with?" },
  { label: "Project", title: "Tell us about your project." },
  { label: "Timeline", title: "When do you need it done?" },
  { label: "Contact", title: "How do we reach you?" },
];

export default function QuoteBuilder() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const set = (key: keyof FormData, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const canAdvance = () => {
    if (step === 0) return !!form.service;
    if (step === 1) return !!form.size;
    if (step === 2) return !!form.timeline;
    if (step === 3) return !!(form.name && form.email && form.phone && form.postcode);
    return false;
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div
            className="w-16 h-16 mx-auto mb-8 flex items-center justify-center"
            style={{ background: "var(--green-deep)" }}
          >
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path d="M4 14l7 7 13-13" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 className="font-display font-bold text-4xl mb-4" style={{ color: "var(--charcoal)" }}>
            Quote request received!
          </h2>
          <p className="text-sm leading-8" style={{ color: "var(--grey)" }}>
            Thanks, {form.name.split(" ")[0]}. We&apos;ll review your project details and be in touch within 1 business day to arrange a free site visit.
          </p>
          <div className="mt-8 flex gap-4 justify-center flex-wrap">
            <Link href="/projects" className="btn-outline-green">
              View Our Work
            </Link>
            <Link href="/" className="btn-green">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 lg:px-10 py-12 lg:py-20">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <span className="tag mb-4 block w-fit" style={{ color: "var(--green-deep)", borderColor: "var(--green-deep)" }}>
            Free Quote — No Obligation
          </span>
          <h1 className="font-display font-bold text-4xl lg:text-5xl leading-tight" style={{ color: "var(--charcoal)" }}>
            {STEPS[step].title}
          </h1>

          {/* Progress */}
          <div className="mt-8 flex items-center gap-3">
            {STEPS.map((s, i) => (
              <div key={s.label} className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 flex items-center justify-center text-xs font-bold transition-all duration-300"
                    style={{
                      background: i <= step ? "var(--green-deep)" : "transparent",
                      color: i <= step ? "white" : "var(--grey-light)",
                      border: i <= step ? "none" : "1px solid var(--grey-light)",
                    }}
                  >
                    {i < step ? (
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M1.5 6l3 3 6-6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    ) : (
                      i + 1
                    )}
                  </div>
                  <span
                    className="text-xs font-medium hidden sm:block"
                    style={{ color: i === step ? "var(--charcoal)" : "var(--grey-light)" }}
                  >
                    {s.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className="h-px w-8 lg:w-16 transition-all duration-300"
                    style={{ background: i < step ? "var(--green-deep)" : "rgba(0,0,0,0.12)" }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 0: Service */}
        {step === 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES.map((svc) => (
              <button
                key={svc.id}
                onClick={() => set("service", svc.id)}
                className="flex flex-col items-start gap-3 p-6 text-left transition-all duration-200 border"
                style={{
                  background: form.service === svc.id ? "var(--green-deep)" : "var(--white)",
                  borderColor: form.service === svc.id ? "var(--green-deep)" : "rgba(0,0,0,0.1)",
                  color: form.service === svc.id ? "white" : "var(--charcoal)",
                }}
              >
                <span className="text-2xl">{svc.icon}</span>
                <span className="text-sm font-semibold leading-5">{svc.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Step 1: Project details */}
        {step === 1 && (
          <div className="flex flex-col gap-10">
            <div>
              <p className="text-sm font-semibold mb-4" style={{ color: "var(--charcoal)" }}>
                How large is the area?
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {SIZES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => set("size", s.id)}
                    className="flex flex-col items-start gap-1 p-5 text-left border transition-all duration-200"
                    style={{
                      background: form.size === s.id ? "var(--green-deep)" : "var(--white)",
                      borderColor: form.size === s.id ? "var(--green-deep)" : "rgba(0,0,0,0.1)",
                      color: form.size === s.id ? "white" : "var(--charcoal)",
                    }}
                  >
                    <span className="font-semibold text-sm">{s.label}</span>
                    <span className="text-xs opacity-60">{s.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4" style={{ color: "var(--charcoal)" }}>
                Any additional details? <span className="font-normal text-xs" style={{ color: "var(--grey-light)" }}>(optional)</span>
              </p>
              <textarea
                rows={4}
                placeholder="Describe your project, any specific requirements, or questions you have..."
                value={form.details}
                onChange={(e) => set("details", e.target.value)}
                className="form-input-box w-full resize-none text-sm"
              />
            </div>
          </div>
        )}

        {/* Step 2: Timeline + Budget */}
        {step === 2 && (
          <div className="flex flex-col gap-10">
            <div>
              <p className="text-sm font-semibold mb-4" style={{ color: "var(--charcoal)" }}>
                When do you want the work done?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {TIMELINES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => set("timeline", t.id)}
                    className="flex items-center gap-3 p-5 text-left border transition-all duration-200"
                    style={{
                      background: form.timeline === t.id ? "var(--green-deep)" : "var(--white)",
                      borderColor: form.timeline === t.id ? "var(--green-deep)" : "rgba(0,0,0,0.1)",
                      color: form.timeline === t.id ? "white" : "var(--charcoal)",
                    }}
                  >
                    <div
                      className="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0"
                      style={{
                        borderColor: form.timeline === t.id ? "white" : "rgba(0,0,0,0.2)",
                      }}
                    >
                      {form.timeline === t.id && (
                        <div className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </div>
                    <span className="text-sm font-medium">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4" style={{ color: "var(--charcoal)" }}>
                Approximate budget? <span className="font-normal text-xs" style={{ color: "var(--grey-light)" }}>(helps us tailor our approach)</span>
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
                {BUDGETS.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => set("budget", b.id)}
                    className="p-4 text-sm font-medium border transition-all duration-200"
                    style={{
                      background: form.budget === b.id ? "var(--green-deep)" : "var(--white)",
                      borderColor: form.budget === b.id ? "var(--green-deep)" : "rgba(0,0,0,0.1)",
                      color: form.budget === b.id ? "white" : "var(--charcoal)",
                    }}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Contact details */}
        {step === 3 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "var(--grey)" }}>
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="John Smith"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                className="form-input"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "var(--grey)" }}>
                Email Address *
              </label>
              <input
                type="email"
                required
                placeholder="john@example.com"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                className="form-input"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "var(--grey)" }}>
                Phone Number *
              </label>
              <input
                type="tel"
                required
                placeholder="07700 900000"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                className="form-input"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "var(--grey)" }}>
                Postcode *
              </label>
              <input
                type="text"
                required
                placeholder="NN1 1AA"
                value={form.postcode}
                onChange={(e) => set("postcode", e.target.value.toUpperCase())}
                className="form-input"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "var(--grey)" }}>
                Best time to call
              </label>
              <input
                type="text"
                placeholder="e.g. Mornings, after 5pm"
                value={form.message}
                onChange={(e) => set("message", e.target.value)}
                className="form-input"
              />
            </div>
            <div className="sm:col-span-2">
              <p className="text-xs leading-6" style={{ color: "var(--grey-light)" }}>
                By submitting this form you agree to be contacted by Stateland Services about your quote request. We never share your details with third parties.
              </p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-12 flex items-center justify-between">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="flex items-center gap-2 text-sm font-medium transition-opacity"
            style={{ color: "var(--grey)", opacity: step === 0 ? 0 : 1, pointerEvents: step === 0 ? "none" : "auto" }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M12 8H4M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back
          </button>

          <div className="flex items-center gap-4">
            {error && <p className="text-xs text-red-600">{error}</p>}
            {step < STEPS.length - 1 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                disabled={!canAdvance()}
                className="btn-green"
                style={{ opacity: canAdvance() ? 1 : 0.4, cursor: canAdvance() ? "pointer" : "not-allowed" }}
              >
                Continue
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!canAdvance() || submitting}
                className="btn-green"
                style={{ opacity: canAdvance() && !submitting ? 1 : 0.4 }}
              >
                {submitting ? "Sending..." : "Submit Quote Request →"}
              </button>
            )}
          </div>
        </div>

        {/* Trust signals */}
        <div className="mt-16 pt-10 flex flex-wrap gap-6" style={{ borderTop: "1px solid rgba(0,0,0,0.08)" }}>
          {[
            "✓ Free site visit included",
            "✓ No-obligation quote",
            "✓ Response within 1 business day",
            "✓ 2-year workmanship guarantee",
          ].map((t) => (
            <span key={t} className="text-xs font-medium" style={{ color: "var(--grey)" }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
