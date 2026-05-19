import type { Metadata } from "next";
import QuoteBuilder from "./QuoteBuilder";

export const metadata: Metadata = {
  title: "Get a Free Quote | Stateland Services",
  description:
    "Get a free, no-obligation quote for landscaping, garden design, patio installation, fencing, or lawn care in Northampton.",
};

export default function QuotePage() {
  return (
    <div className="min-h-screen pt-20" style={{ background: "var(--cream)" }}>
      <QuoteBuilder />
    </div>
  );
}
