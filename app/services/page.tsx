import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimateIn from "@/components/AnimateIn";
import LeadCaptureBanner from "@/components/LeadCaptureBanner";

export const metadata: Metadata = {
  title: "Services | Stateland Services — Landscaping Northampton",
  description:
    "Professional lawn care, patio installation, decking, fencing, driveways, and garden design services across Northampton.",
};

const services = [
  {
    id: "lawn-care",
    num: "01",
    title: "Lawn Care",
    sub: "& Maintenance",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80",
    intro:
      "A great lawn is the foundation of any beautiful garden. Our lawn care programmes cover everything from routine mowing to full remediation of tired, patchy grass.",
    items: [
      "Regular mowing and edging",
      "Scarification and aeration",
      "Over-seeding and lawn renovation",
      "Weed, moss, and disease control",
      "Seasonal fertilisation programmes",
      "One-off tidy-ups and lawn strips",
    ],
  },
  {
    id: "patio",
    num: "02",
    title: "Patio, Decking",
    sub: "& Driveways",
    image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=900&q=80",
    intro:
      "Hard landscaping done properly lasts decades. We supply and install a wide range of materials — natural stone, porcelain, block paving, resin, and composite decking.",
    items: [
      "Natural stone and porcelain patios",
      "Composite and timber decking",
      "Block-paved and resin driveways",
      "Gravel driveways and pathways",
      "Steps, edging, and borders",
      "Full ground preparation and drainage",
    ],
  },
  {
    id: "fencing",
    num: "03",
    title: "Fencing",
    sub: "& Boundaries",
    image: "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?w=900&q=80",
    intro:
      "Whether you need privacy, security, or simply to define your space, we install a full range of fencing styles to suit any garden and budget.",
    items: [
      "Close-board privacy fencing",
      "Feather-edge panels",
      "Post-and-rail and post-and-wire",
      "Trellis and decorative fencing",
      "Concrete and metal posts",
      "Gate installation and automation",
    ],
  },
  {
    id: "design",
    num: "04",
    title: "Garden Design",
    sub: "& Makeovers",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80",
    intro:
      "Your outdoor space should be an extension of your home. We offer full design-and-build services — from initial concept sketches through planting plans to finished installation.",
    items: [
      "Full garden redesign and planning",
      "Planting design and supply",
      "Raised beds and vegetable gardens",
      "Outdoor lighting installation",
      "Water features and ponds",
      "Seasonal planting and maintenance plans",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative flex items-end pt-36 pb-20 px-6 lg:px-10 overflow-hidden"
        style={{ background: "var(--green-deep)", minHeight: "50vh" }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=60")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <AnimateIn>
            <span className="tag text-white/50 mb-6 block w-fit">What We Offer</span>
            <h1 className="font-display font-black text-white leading-none" style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}>
              Our<br />
              <em className="italic" style={{ color: "var(--green-light)" }}>Services</em>
            </h1>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <p className="text-white/50 mt-6 max-w-md leading-8 text-sm">
              From regular lawn maintenance to complete garden transformations — every service is delivered by our experienced local team.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Services list */}
      <section className="py-0" style={{ background: "var(--cream)" }}>
        {services.map((svc, i) => {
          const isEven = i % 2 === 0;
          return (
            <div
              key={svc.id}
              id={svc.id}
              className="py-24 lg:py-32 px-6 lg:px-10"
              style={{ background: isEven ? "var(--cream)" : "var(--white)" }}
            >
              <div
                className={`max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                  !isEven ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Image */}
                <AnimateIn variant={isEven ? "slideLeft" : "slideRight"}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={svc.image}
                      alt={svc.title}
                      fill
                      className="object-cover"
                    />
                    {/* Number overlay */}
                    <div
                      className="absolute top-4 left-4 font-display font-black text-white/20 leading-none select-none"
                      style={{ fontSize: "8rem" }}
                    >
                      {svc.num}
                    </div>
                  </div>
                </AnimateIn>

                {/* Content */}
                <AnimateIn variant={isEven ? "slideRight" : "slideLeft"} delay={0.1}>
                  <span className="tag mb-4 block w-fit" style={{ color: "var(--green-deep)", borderColor: "var(--green-deep)" }}>
                    {svc.num} / {services.length}
                  </span>
                  <h2 className="font-display font-bold text-4xl lg:text-5xl leading-tight" style={{ color: "var(--charcoal)" }}>
                    {svc.title}
                    <br />
                    <span style={{ color: "var(--green-deep)" }}>{svc.sub}</span>
                  </h2>
                  <p className="mt-6 text-sm leading-8" style={{ color: "var(--grey)", maxWidth: "420px" }}>
                    {svc.intro}
                  </p>
                  <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {svc.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm" style={{ color: "var(--charcoal)" }}>
                        <span
                          className="mt-1 w-4 h-4 shrink-0 flex items-center justify-center"
                          style={{ color: "var(--green-deep)" }}
                        >
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M1 6l3.5 3.5L11 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link href="/quote" className="btn-green mt-10">
                    Get a Quote for This →
                  </Link>
                </AnimateIn>
              </div>
            </div>
          );
        })}
      </section>

      {/* Lead capture */}
      <LeadCaptureBanner
        title="Not sure what you need?"
        subtitle="We offer free site visits across Northampton. Come, we'll assess and advise — no pressure, no obligation."
      />
    </>
  );
}
