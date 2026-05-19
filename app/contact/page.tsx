import type { Metadata } from "next";
import ContactForm from "./ContactForm";
import AnimateIn from "@/components/AnimateIn";

export const metadata: Metadata = {
  title: "Contact | Stateland Services — Landscaping Northampton",
  description:
    "Get in touch with Stateland Services. Call, email, or fill in our contact form — we'll get back to you within 1 business day.",
};

const contactDetails = [
  {
    label: "Phone",
    value: "01604 000 000",
    href: "tel:01604000000",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M4 2h4l1.5 4.5-2.5 1.5a11 11 0 005 5l1.5-2.5L18 12v4a2 2 0 01-2 2C8.1 18 2 11.9 2 4a2 2 0 012-2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: "Email",
    value: "hello@statelandservices.co.uk",
    href: "mailto:hello@statelandservices.co.uk",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="4" width="16" height="12" rx="1" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M2 7l8 5.5L18 7" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: "Location",
    value: "Northampton, Northamptonshire",
    href: "#",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2C7 2 4.5 4.5 4.5 7.5 4.5 12.5 10 18 10 18s5.5-5.5 5.5-10.5C15.5 4.5 13 2 10 2z" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="10" cy="7.5" r="2" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    label: "Hours",
    value: "Mon–Fri 7am–6pm, Sat 8am–2pm",
    href: "#",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M10 5.5v4.5l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative flex items-end pt-36 pb-20 px-6 lg:px-10"
        style={{ background: "var(--charcoal)", minHeight: "45vh" }}
      >
        <div className="max-w-7xl mx-auto w-full">
          <AnimateIn>
            <span className="tag text-white/50 mb-6 block w-fit">Get In Touch</span>
            <h1
              className="font-display font-black text-white leading-none"
              style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
            >
              Let&apos;s<br />
              <em className="italic" style={{ color: "var(--green-light)" }}>Talk</em>
            </h1>
          </AnimateIn>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-20 lg:py-28 px-6 lg:px-10" style={{ background: "var(--cream)" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          {/* Left: info */}
          <div className="lg:col-span-5">
            <AnimateIn variant="slideLeft">
              <h2 className="font-display font-bold text-3xl lg:text-4xl leading-tight mb-4" style={{ color: "var(--charcoal)" }}>
                We&apos;d love to hear from you.
              </h2>
              <p className="text-sm leading-8 mb-12" style={{ color: "var(--grey)" }}>
                Whether you have a specific project in mind or just want to explore what&apos;s possible, get in touch. We offer free site visits and respond within 1 business day.
              </p>

              <div className="flex flex-col gap-6">
                {contactDetails.map((d) => (
                  <a
                    key={d.label}
                    href={d.href}
                    className="flex items-start gap-4 group"
                    style={{ textDecoration: "none" }}
                  >
                    <div
                      className="w-10 h-10 shrink-0 flex items-center justify-center"
                      style={{ background: "var(--green-pale)", color: "var(--green-deep)" }}
                    >
                      {d.icon}
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "var(--grey-light)" }}>
                        {d.label}
                      </div>
                      <div
                        className="text-sm font-medium group-hover:underline transition-all"
                        style={{ color: "var(--charcoal)" }}
                      >
                        {d.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-12 p-6" style={{ background: "var(--green-pale)" }}>
                <p className="text-sm font-semibold mb-1" style={{ color: "var(--green-deep)" }}>
                  Prefer to get a detailed quote?
                </p>
                <p className="text-xs leading-6" style={{ color: "var(--grey)" }}>
                  Use our quote builder for a tailored response to your specific project.
                </p>
                <a href="/quote" className="btn-green mt-4 text-xs">
                  Quote Builder →
                </a>
              </div>
            </AnimateIn>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-7">
            <AnimateIn variant="slideRight" delay={0.1}>
              <ContactForm />
            </AnimateIn>
          </div>
        </div>
      </section>
    </>
  );
}
