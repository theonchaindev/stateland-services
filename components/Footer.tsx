import Link from "next/link";

const services = [
  "Lawn Care & Maintenance",
  "Patio & Decking",
  "Driveways",
  "Fencing",
  "Garden Design",
  "Garden Makeovers",
];

const links = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About Us" },
  { href: "/quote", label: "Get a Quote" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--charcoal)" }} className="text-white">
      {/* Top strip */}
      <div
        className="py-16 px-6 lg:px-10"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-8 h-8 flex items-center justify-center"
                style={{ background: "var(--green-deep)" }}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M9 2C5.5 2 2 5 2 9s3 7 7 7 7-3 7-7-3.5-7-7-7z" fill="none" stroke="white" strokeWidth="1.5"/>
                  <path d="M9 2C9 2 6 6 6 10M9 2C9 2 12 6 12 10M9 16V10M6 10h6" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="font-display font-bold text-xl text-white">
                Stateland<span style={{ color: "var(--green-light)" }}>.</span>
              </span>
            </div>
            <p className="text-sm leading-7" style={{ color: "rgba(255,255,255,0.5)" }}>
              Transforming outdoor spaces across Northampton and the surrounding areas. Quality landscaping with a personal touch.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
              <a href="tel:01604000000" className="link-hover hover:text-white transition-colors">
                01604 000 000
              </a>
              <a href="mailto:hello@statelandservices.co.uk" className="link-hover hover:text-white transition-colors">
                hello@statelandservices.co.uk
              </a>
              <span>Northampton, NN1</span>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: "var(--green-light)" }}>
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    href="/services"
                    className="text-sm link-hover transition-colors"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation + CTA */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-semibold tracking-widest uppercase mb-6" style={{ color: "var(--green-light)" }}>
              Navigation
            </h4>
            <ul className="flex flex-col gap-3 mb-10">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm link-hover transition-colors"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/quote" className="btn-green w-fit">
              Free Quote →
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="px-6 lg:px-10 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
          <span>© {new Date().getFullYear()} Stateland Services Ltd. All rights reserved.</span>
          <span>Northampton, Northamptonshire</span>
        </div>
      </div>
    </footer>
  );
}
