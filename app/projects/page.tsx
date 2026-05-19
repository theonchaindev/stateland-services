import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimateIn from "@/components/AnimateIn";
import LeadCaptureBanner from "@/components/LeadCaptureBanner";

export const metadata: Metadata = {
  title: "Projects | Stateland Services — Landscaping Northampton",
  description:
    "Browse our portfolio of completed landscaping projects across Northampton — garden designs, patios, fencing, driveways, and lawn care.",
};

const projects = [
  {
    title: "Full Garden Redesign",
    location: "Kingsthorpe, Northampton",
    category: "Garden Design",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80",
    desc: "Complete transformation of a neglected rear garden. New porcelain patio, raised planting beds, lawn renovation, and outdoor lighting.",
    size: "large",
  },
  {
    title: "Natural Stone Patio",
    location: "Weston Favell",
    category: "Patio & Decking",
    image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=800&q=80",
    desc: "Sandstone patio with steel edging, steps, and integrated lighting.",
    size: "small",
  },
  {
    title: "Lawn Renovation",
    location: "Duston, Northampton",
    category: "Lawn Care",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    desc: "Full lawn scarification, overseeding, and a 12-month maintenance programme.",
    size: "small",
  },
  {
    title: "Composite Decking & Pergola",
    location: "Abington, Northampton",
    category: "Patio & Decking",
    image: "https://images.unsplash.com/photo-1584824486509-112e4181ff6b?w=900&q=80",
    desc: "Large composite decking area with a timber pergola, integrated lighting, and privacy screening.",
    size: "large",
  },
  {
    title: "Block Paved Driveway",
    location: "Moulton, Northampton",
    category: "Driveways",
    image: "https://images.unsplash.com/photo-1503708928676-1cb796a0891e?w=800&q=80",
    desc: "Full driveway replacement with block paving, new kerbs, and drainage.",
    size: "small",
  },
  {
    title: "Close-Board Fencing",
    location: "Billing, Northampton",
    category: "Fencing",
    image: "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?w=800&q=80",
    desc: "60m of close-board fencing with concrete posts and gravel boards.",
    size: "small",
  },
  {
    title: "Rear Garden Makeover",
    location: "Hardingstone",
    category: "Garden Design",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=80",
    desc: "Planting design, raised vegetable beds, new turf, and slate path installation.",
    size: "large",
  },
  {
    title: "Resin Driveway",
    location: "Ecton, Northampton",
    category: "Driveways",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    desc: "Resin-bound gravel driveway — low maintenance, SuDS-compliant, and beautifully finished.",
    size: "small",
  },
];

const categories = ["All", "Garden Design", "Patio & Decking", "Driveways", "Fencing", "Lawn Care"];

export default function ProjectsPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative flex items-end pt-36 pb-20 px-6 lg:px-10 overflow-hidden"
        style={{ background: "var(--charcoal)", minHeight: "50vh" }}
      >
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <AnimateIn>
            <span className="tag text-white/50 mb-6 block w-fit">Portfolio</span>
            <h1
              className="font-display font-black text-white leading-none"
              style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
            >
              Our<br />
              <em className="italic" style={{ color: "var(--green-light)" }}>Projects</em>
            </h1>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <p className="text-white/50 mt-6 max-w-md leading-8 text-sm">
              Every project is different. Here&apos;s a selection of the gardens we&apos;ve transformed across Northampton and the surrounding villages.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Category filter — static for now, hydration-safe */}
      <section style={{ background: "var(--white)", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex gap-3 flex-wrap">
          {categories.map((cat, i) => (
            <span
              key={cat}
              className="tag cursor-pointer transition-colors"
              style={{
                color: i === 0 ? "var(--white)" : "var(--grey)",
                background: i === 0 ? "var(--green-deep)" : "transparent",
                borderColor: i === 0 ? "var(--green-deep)" : "rgba(0,0,0,0.15)",
              }}
            >
              {cat}
            </span>
          ))}
        </div>
      </section>

      {/* Projects grid */}
      <section className="py-16 lg:py-24 px-6 lg:px-10" style={{ background: "var(--cream)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
            {projects.map((project, i) => {
              const isLarge = project.size === "large";
              const colSpan = isLarge ? "md:col-span-7" : "md:col-span-5";
              const aspect = isLarge ? "aspect-[4/3]" : "aspect-[4/3]";

              return (
                <AnimateIn
                  key={i}
                  className={colSpan}
                  delay={(i % 3) * 0.1}
                  variant="fadeUp"
                >
                  <div className="group relative overflow-hidden bg-white h-full flex flex-col">
                    <div className={`relative ${aspect} overflow-hidden`}>
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        className="absolute top-4 left-4"
                      >
                        <span className="tag text-white/70" style={{ fontSize: "0.62rem", borderColor: "rgba(255,255,255,0.3)" }}>
                          {project.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-display font-bold text-xl" style={{ color: "var(--charcoal)" }}>
                        {project.title}
                      </h3>
                      <p className="text-xs mt-1 font-medium tracking-wide uppercase" style={{ color: "var(--green-deep)" }}>
                        {project.location}
                      </p>
                      <p className="text-sm mt-3 leading-7 flex-1" style={{ color: "var(--grey)" }}>
                        {project.desc}
                      </p>
                    </div>
                  </div>
                </AnimateIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 lg:px-10" style={{ background: "var(--white)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <AnimateIn>
            <h2 className="font-display font-bold text-4xl lg:text-5xl leading-tight" style={{ color: "var(--charcoal)" }}>
              Like what you see?<br />
              <span style={{ color: "var(--green-deep)" }}>Let&apos;s talk.</span>
            </h2>
            <p className="mt-6 text-sm leading-8" style={{ color: "var(--grey)" }}>
              Every garden is different. Get in touch for a free site visit and personalised quote.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <Link href="/quote" className="btn-green">
                Get Free Quote →
              </Link>
              <Link href="/contact" className="btn-outline-green">
                Get In Touch
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>

      <LeadCaptureBanner title="Your garden could be next." subtitle="Tell us what you're looking for and we'll come to you. Free, no-obligation site visit." />
    </>
  );
}
