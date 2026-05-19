"use client";

import { useState } from "react";

type Fields = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

const INITIAL: Fields = { name: "", email: "", phone: "", service: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState<Fields>(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const set = (k: keyof Fields, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, type: "contact_form" }),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch {
      setError("Something went wrong — please try calling us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        className="p-10 text-center"
        style={{ background: "var(--white)" }}
      >
        <div
          className="w-14 h-14 mx-auto mb-6 flex items-center justify-center"
          style={{ background: "var(--green-deep)" }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M3 11l6 6 10-10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h3 className="font-display text-2xl font-bold mb-3" style={{ color: "var(--charcoal)" }}>
          Message sent!
        </h3>
        <p className="text-sm leading-7" style={{ color: "var(--grey)" }}>
          Thanks for getting in touch. We&apos;ll get back to you within 1 business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: "var(--grey)" }}>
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
          <label className="block text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: "var(--grey)" }}>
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
          <label className="block text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: "var(--grey)" }}>
            Phone Number
          </label>
          <input
            type="tel"
            placeholder="07700 900000"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            className="form-input"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: "var(--grey)" }}>
            Service Interested In
          </label>
          <select
            value={form.service}
            onChange={(e) => set("service", e.target.value)}
            className="form-input"
            style={{ appearance: "none" }}
          >
            <option value="">Select a service...</option>
            <option value="lawn">Lawn Care & Maintenance</option>
            <option value="patio">Patio, Decking & Driveways</option>
            <option value="fencing">Fencing</option>
            <option value="design">Garden Design & Makeover</option>
            <option value="other">Other / Not Sure</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: "var(--grey)" }}>
          Your Message *
        </label>
        <textarea
          required
          rows={5}
          placeholder="Tell us about your project or question..."
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          className="form-input resize-none"
          style={{ minHeight: "120px" }}
        />
      </div>

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      <div className="flex items-center justify-between flex-wrap gap-4">
        <p className="text-xs" style={{ color: "var(--grey-light)" }}>
          We respond within 1 business day.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="btn-green"
          style={{ opacity: submitting ? 0.6 : 1 }}
        >
          {submitting ? "Sending..." : "Send Message →"}
        </button>
      </div>
    </form>
  );
}
