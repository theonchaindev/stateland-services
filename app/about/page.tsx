import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimateIn from "@/components/AnimateIn";
import LeadCaptureBanner from "@/components/LeadCaptureBanner";

export const metadata: Metadata = {
  title: "About | Stateland Services — Landscaping Northampton",
  description:
    "Learn about Stateland Services — a family-run landscaping business serving Northampton and surrounding areas for over 15 years.",
};

const values = [
  {
    title: "Honest Pricing",
    desc: "Fixed-price quotes with no hidden extras. What we quote is what you pay.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M11 7v4l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Quality Materials",
    desc: "We only use proven, quality materials sourced from trusted UK suppliers.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 2l2.5 5.5H19l-4.5 3.5 1.5 6L11 14l-5 3 1.5-6L3 7.5h5.5L11 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Local & Reliable",
    desc: "Based in Northampton, we know the area, the soil, and the seasons.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 2C7.5 2 5 5 5 8.5c0 5.5 6 11.5 6 11.5s6-6 6-11.5C17 5 14.5 2 11 2z" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="11" cy="8.5" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    title: "2-Year Guarantee",
    desc: "All our workmanship is guaranteed for 2 years. If something isn't right, we fix it.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 2l2.2 4.5 5 .7-3.6 3.5.85 5L11 13.25 7.55 15.7l.85-5L4.8 7.2l5-.7L11 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

const team = [
  {
    name: "Owner / Lead Landscaper",
    bio: "With over 15 years in the industry, the business was built on repeat referrals and an honest approach to every project.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    name: "Senior Landscaper",
    bio: "Specialising in hard landscaping — patios, driveways, and fencing. Meticulous attention to detail in every installation.",
    image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=400&q=80",
  },
  {
    name: "Garden Designer",
    bio: "RHS-qualified designer with a passion for planting design that works with the local climate and soil types of Northamptonshire.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative flex items-end pt-36 pb-20 px-6 lg:px-10 overflow-hidden"
        style={{ background: "var(--green-deep)", minHeight: "55vh" }}
      >
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=60")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <AnimateIn>
            <span className="tag text-white/50 mb-6 block w-fit">Our Story</span>
            <h1
              className="font-display font-black text-white leading-none"
              style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
            >
              About<br />
              <em className="italic" style={{ color: "var(--green-light)" }}>Stateland</em>
            </h1>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <p className="text-white/50 mt-6 max-w-md leading-8 text-sm">
              A family-run landscaping business, born and based in Northampton.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 lg:py-32 px-6 lg:px-10" style={{ background: "var(--cream)" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <AnimateIn variant="slideLeft">
            <div className="relative">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1584824486509-112e4181ff6b?w=800&q=80"
                  alt="Stateland Services team at work"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Stats badge */}
              <div
                className="absolute -bottom-8 -right-4 lg:-right-8 p-6 text-white"
                style={{ background: "var(--charcoal)", width: "180px" }}
              >
                <div className="font-display font-black text-4xl" style={{ color: "var(--green-light)" }}>15+</div>
                <div className="text-xs mt-1 text-white/50 uppercase tracking-wide">Years serving<br />Northampton</div>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn variant="slideRight" delay={0.15}>
            <span className="tag mb-6 block w-fit" style={{ color: "var(--green-deep)", borderColor: "var(--green-deep)" }}>Who We Are</span>
            <h2 className="font-display font-bold text-4xl lg:text-5xl leading-tight" style={{ color: "var(--charcoal)" }}>
              Built on word<br />of mouth.
            </h2>
            <div className="mt-6 space-y-5 text-sm leading-8" style={{ color: "var(--grey)" }}>
              <p>
                Stateland Services was founded with one principle: do good work, and the customers will come. We didn&apos;t start with a marketing budget — we started with a shovel and a reputation we had to earn.
              </p>
              <p>
                Over 15 years later, the majority of our work still comes through referrals from happy clients across Northampton, Kingsthorpe, Duston, Weston Favell, and the surrounding villages.
              </p>
              <p>
                Every project, large or small, is handled personally by our team. We don&apos;t subcontract. We don&apos;t cut corners. And we don&apos;t disappear once the job is done.
              </p>
            </div>
            <Link href="/quote" className="btn-green mt-10">
              Work With Us →
            </Link>
          </AnimateIn>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32 px-6 lg:px-10" style={{ background: "var(--white)" }}>
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <span className="tag mb-4 block w-fit" style={{ color: "var(--green-deep)", borderColor: "var(--green-deep)" }}>Our Values</span>
            <h2 className="font-display font-bold text-4xl lg:text-5xl mb-16 leading-tight">
              How we work.
            </h2>
          </AnimateIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <AnimateIn key={v.title} delay={i * 0.1} variant="fadeUp">
                <div className="flex flex-col gap-5">
                  <div
                    className="w-12 h-12 flex items-center justify-center"
                    style={{ background: "var(--green-pale)", color: "var(--green-deep)" }}
                  >
                    {v.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg" style={{ color: "var(--charcoal)" }}>{v.title}</h3>
                    <p className="mt-2 text-sm leading-7" style={{ color: "var(--grey)" }}>{v.desc}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section
        className="noise py-24 lg:py-32 px-6 lg:px-10 relative"
        style={{ background: "var(--charcoal)" }}
      >
        <div className="max-w-7xl mx-auto relative z-10">
          <AnimateIn>
            <span className="tag text-white/40 mb-4 block w-fit">The Team</span>
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-white mb-16 leading-tight">
              The people behind<br />
              <em className="italic" style={{ color: "var(--green-light)" }}>your garden.</em>
            </h2>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <AnimateIn key={i} delay={i * 0.1} variant="fadeUp">
                <div>
                  <div className="relative aspect-[3/4] overflow-hidden mb-6">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    />
                    <div
                      className="absolute bottom-0 left-0 right-0 h-24"
                      style={{ background: "linear-gradient(to top, var(--charcoal) 0%, transparent 100%)" }}
                    />
                  </div>
                  <h3 className="font-display font-bold text-xl text-white">{member.name}</h3>
                  <p className="mt-3 text-sm leading-7" style={{ color: "rgba(255,255,255,0.45)" }}>{member.bio}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Areas covered */}
      <section className="py-20 px-6 lg:px-10" style={{ background: "var(--green-pale)" }}>
        <div className="max-w-7xl mx-auto">
          <AnimateIn>
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div>
                <span className="tag mb-4 block w-fit" style={{ color: "var(--green-deep)", borderColor: "var(--green-deep)" }}>Coverage Area</span>
                <h2 className="font-display font-bold text-3xl lg:text-4xl leading-tight" style={{ color: "var(--charcoal)" }}>
                  We cover Northampton<br />and surrounding areas.
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  "Northampton", "Kingsthorpe", "Duston", "Weston Favell",
                  "Abington", "Moulton", "Billing", "Hardingstone",
                  "Brixworth", "Wellingborough", "Daventry",
                ].map((area) => (
                  <span
                    key={area}
                    className="text-xs px-3 py-1.5 font-medium"
                    style={{ background: "white", color: "var(--charcoal)" }}
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      <LeadCaptureBanner
        title="Ready to start your project?"
        subtitle="Book a free site visit — we'll come to you, assess the space, and provide a detailed written quote."
      />
    </>
  );
}
