import Link from "next/link";
import Image from "next/image";
import AnimateIn from "@/components/AnimateIn";
import LeadCaptureBanner from "@/components/LeadCaptureBanner";

const services = [
  {
    num: "01",
    title: "Lawn Care",
    sub: "& Maintenance",
    desc: "Regular mowing, edging, scarification, aeration, and seasonal treatments that keep your lawn lush and healthy year-round.",
    href: "/services#lawn-care",
  },
  {
    num: "02",
    title: "Patio, Decking",
    sub: "& Driveways",
    desc: "From natural stone patios to block-paved driveways and composite decking — we design and install hard landscaping that lasts.",
    href: "/services#patio",
  },
  {
    num: "03",
    title: "Fencing",
    sub: "& Boundaries",
    desc: "Privacy panels, close-board, post-and-rail, and decorative fencing — professionally fitted with care for your boundaries.",
    href: "/services#fencing",
  },
  {
    num: "04",
    title: "Garden Design",
    sub: "& Makeovers",
    desc: "Full garden transformations from concept to completion. We listen, design, plant, and build the outdoor space you've always wanted.",
    href: "/services#design",
  },
];

const stats = [
  { value: "200+", label: "Projects completed" },
  { value: "15+", label: "Years experience" },
  { value: "100%", label: "Client satisfaction" },
  { value: "1 day", label: "Quote turnaround" },
];

const testimonials = [
  {
    text: "Stateland transformed our back garden completely. The team was professional, clean, and delivered exactly what they promised. Couldn't be happier.",
    name: "Sarah M.",
    location: "Kingsthorpe, Northampton",
  },
  {
    text: "We had a new patio and fencing installed. The quality is fantastic and the price was very fair. Would recommend to anyone in Northampton.",
    name: "James T.",
    location: "Weston Favell",
  },
  {
    text: "Our lawn was a mess. After one season with Stateland's maintenance plan it looks incredible. Responsive, reliable, and thorough.",
    name: "Linda R.",
    location: "Duston, Northampton",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex overflow-hidden" style={{ background: "var(--charcoal)" }}>
        {/* Left: text */}
        <div className="relative z-10 flex-1 flex flex-col justify-center px-6 lg:px-16 xl:px-24 pt-24 pb-16 lg:max-w-[55%]">
          <AnimateIn delay={0.1}>
            <span className="tag text-white/40 mb-8 block w-fit">Northampton&apos;s Landscaping Specialists</span>
          </AnimateIn>

          <AnimateIn delay={0.2}>
            <h1
              className="font-display font-black text-white leading-[0.9] tracking-tight"
              style={{ fontSize: "clamp(3rem, 7vw, 6.5rem)" }}
            >
              We build<br />
              <em className="italic" style={{ color: "var(--green-light)" }}>beautiful</em><br />
              gardens.
            </h1>
          </AnimateIn>

          <AnimateIn delay={0.35}>
            <p className="mt-8 text-white/50 leading-8 max-w-md" style={{ fontSize: "1rem" }}>
              Professional landscaping, garden design, patio installation, and lawn care across Northampton and the surrounding villages.
            </p>
          </AnimateIn>

          <AnimateIn delay={0.45}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/quote" className="btn-green">
                Get Free Quote
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link href="/projects" className="btn-outline-white">
                View Our Work
              </Link>
            </div>
          </AnimateIn>

          {/* Stats row */}
          <AnimateIn delay={0.55}>
            <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-8" style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "2rem" }}>
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-3xl font-bold text-white">{s.value}</div>
                  <div className="text-xs mt-1 tracking-wide uppercase" style={{ color: "rgba(255,255,255,0.35)" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </AnimateIn>
        </div>

        {/* Right: image */}
        <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[48%]">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80"
            alt="Beautiful landscaped garden"
            fill
            className="object-cover"
            priority
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to right, var(--charcoal) 0%, transparent 30%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to top, var(--charcoal) 0%, transparent 40%)",
            }}
          />
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
          <div
            className="w-px h-12 animate-pulse"
            style={{ background: "linear-gradient(to bottom, transparent, var(--green-light))" }}
          />
          <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 lg:py-32 px-6 lg:px-10" style={{ background: "var(--cream)" }}>
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
              <div>
                <span className="tag mb-4 block w-fit" style={{ color: "var(--green-deep)", borderColor: "var(--green-deep)" }}>What We Do</span>
                <h2 className="font-display font-bold text-4xl lg:text-5xl leading-tight" style={{ color: "var(--charcoal)" }}>
                  Services built<br />for every garden.
                </h2>
              </div>
              <Link href="/services" className="btn-outline-green">
                All Services →
              </Link>
            </div>
          </AnimateIn>

          <div className="flex flex-col divide-y" style={{ borderTop: "1px solid rgba(0,0,0,0.08)", borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
            {services.map((svc, i) => (
              <AnimateIn key={svc.num} delay={i * 0.08} variant="fadeUp">
                <Link
                  href={svc.href}
                  className="group flex items-center gap-6 lg:gap-12 py-8 lg:py-10 hover:bg-white transition-colors duration-200 px-2 lg:px-4 -mx-2 lg:-mx-4 rounded"
                >
                  {/* Ghost number */}
                  <span
                    className="ghost-num select-none shrink-0 hidden sm:block"
                    style={{ fontSize: "clamp(3rem, 6vw, 5rem)", color: "var(--green-deep)" }}
                  >
                    {svc.num}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3
                          className="font-display font-bold text-2xl lg:text-3xl leading-tight"
                          style={{ color: "var(--charcoal)" }}
                        >
                          {svc.title}
                          <span style={{ color: "var(--green-deep)" }}> {svc.sub}</span>
                        </h3>
                        <p className="mt-3 text-sm leading-7 max-w-lg" style={{ color: "var(--grey)" }}>
                          {svc.desc}
                        </p>
                      </div>
                      <div
                        className="shrink-0 w-10 h-10 flex items-center justify-center border border-current transition-all duration-200 group-hover:bg-green-deep"
                        style={{ color: "var(--green-deep)", borderColor: "var(--green-deep)" }}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          className="transform group-hover:translate-x-1 transition-transform duration-200"
                        >
                          <path d="M2 8h12M8 2l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US — dark section */}
      <section
        className="noise py-24 lg:py-32 px-6 lg:px-10 relative overflow-hidden"
        style={{ background: "var(--charcoal)" }}
      >
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <AnimateIn variant="slideLeft">
              <span className="tag text-white/40 mb-6 block w-fit">Why Stateland</span>
              <h2 className="font-display font-bold text-4xl lg:text-5xl text-white leading-tight">
                Local expertise.<br />
                <em className="italic" style={{ color: "var(--green-light)" }}>Lasting results.</em>
              </h2>
              <p className="mt-6 text-white/50 leading-8 text-sm max-w-md">
                We&apos;ve been transforming gardens across Northampton for over 15 years. Every project is handled personally by our team — no subcontractors, no shortcuts.
              </p>

              <ul className="mt-10 flex flex-col gap-5">
                {[
                  "Free, no-obligation site visits and quotes",
                  "Fully insured with public liability cover",
                  "All work guaranteed — 2 year workmanship warranty",
                  "Local to Northampton — fast response times",
                  "Transparent, fixed-price quotes. No hidden costs.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/60">
                    <span
                      className="mt-0.5 w-5 h-5 shrink-0 flex items-center justify-center rounded-full"
                      style={{ background: "var(--green-deep)" }}
                    >
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <Link href="/about" className="btn-outline-white mt-10 w-fit">
                About Us →
              </Link>
            </AnimateIn>

            <AnimateIn variant="slideRight">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1584824486509-112e4181ff6b?w=800&q=80"
                  alt="Landscaping work in progress"
                  fill
                  className="object-cover"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 p-6"
                  style={{ background: "linear-gradient(to top, rgba(26,26,24,0.95) 0%, transparent 100%)" }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
                      style={{ background: "var(--green-deep)" }}
                    >
                      15+
                    </div>
                    <div>
                      <div className="text-white text-sm font-medium">Years in Northampton</div>
                      <div className="text-white/40 text-xs">200+ completed projects</div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* PROJECTS PREVIEW */}
      <section className="py-24 lg:py-32 px-6 lg:px-10" style={{ background: "var(--cream)" }}>
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
              <div>
                <span className="tag mb-4 block w-fit" style={{ color: "var(--green-deep)", borderColor: "var(--green-deep)" }}>Our Work</span>
                <h2 className="font-display font-bold text-4xl lg:text-5xl leading-tight">
                  Recent projects.
                </h2>
              </div>
              <Link href="/projects" className="btn-outline-green">
                See All Projects →
              </Link>
            </div>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6">
            {/* Large feature project */}
            <AnimateIn className="md:col-span-7" variant="slideLeft">
              <Link href="/projects" className="group relative block aspect-[4/3] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000&q=80"
                  alt="Garden transformation project"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(26,26,24,0.85) 0%, transparent 60%)" }}
                />
                <div className="absolute bottom-0 left-0 p-6 lg:p-8">
                  <span className="tag text-white/60 mb-3 block w-fit">Garden Design</span>
                  <h3 className="font-display text-2xl lg:text-3xl font-bold text-white">
                    Full Garden Makeover<br />Kingsthorpe
                  </h3>
                </div>
              </Link>
            </AnimateIn>

            {/* Right column — two stacked */}
            <div className="md:col-span-5 flex flex-col gap-4 lg:gap-6">
              <AnimateIn variant="slideRight" delay={0.1}>
                <Link href="/projects" className="group relative block aspect-video overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=800&q=80"
                    alt="Patio installation"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, rgba(26,26,24,0.85) 0%, transparent 60%)" }}
                  />
                  <div className="absolute bottom-0 left-0 p-5">
                    <span className="tag text-white/60 mb-2 block w-fit" style={{ fontSize: "0.6rem" }}>Patio & Decking</span>
                    <h3 className="font-display text-lg font-bold text-white">Natural Stone Patio, Weston Favell</h3>
                  </div>
                </Link>
              </AnimateIn>
              <AnimateIn variant="slideRight" delay={0.2}>
                <Link href="/projects" className="group relative block aspect-video overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
                    alt="Lawn maintenance"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, rgba(26,26,24,0.85) 0%, transparent 60%)" }}
                  />
                  <div className="absolute bottom-0 left-0 p-5">
                    <span className="tag text-white/60 mb-2 block w-fit" style={{ fontSize: "0.6rem" }}>Lawn Care</span>
                    <h3 className="font-display text-lg font-bold text-white">Lawn Revival, Duston</h3>
                  </div>
                </Link>
              </AnimateIn>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 lg:py-32 px-6 lg:px-10" style={{ background: "var(--green-pale)" }}>
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <span className="tag mb-4 block w-fit" style={{ color: "var(--green-deep)", borderColor: "var(--green-deep)" }}>What Clients Say</span>
            <h2 className="font-display font-bold text-4xl lg:text-5xl mb-16 leading-tight">
              Don&apos;t take<br />our word for it.
            </h2>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <AnimateIn key={i} delay={i * 0.1} variant="fadeUp">
                <div
                  className="p-8 flex flex-col justify-between h-full"
                  style={{ background: "var(--white)", minHeight: "260px" }}
                >
                  {/* Quote mark */}
                  <div>
                    <span
                      className="font-display text-6xl font-black leading-none block mb-4"
                      style={{ color: "var(--green-light)", lineHeight: "0.8" }}
                    >
                      &ldquo;
                    </span>
                    <p className="text-sm leading-8" style={{ color: "var(--grey)" }}>
                      {t.text}
                    </p>
                  </div>
                  <div className="mt-8 flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: "var(--green-deep)" }}
                    >
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="text-sm font-semibold" style={{ color: "var(--charcoal)" }}>{t.name}</div>
                      <div className="text-xs" style={{ color: "var(--grey-light)" }}>{t.location}</div>
                    </div>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* LEAD CAPTURE */}
      <LeadCaptureBanner
        title="Ready to transform your garden?"
        subtitle="Book a free site visit and get a detailed quote — no obligation, no pressure."
      />
    </>
  );
}
