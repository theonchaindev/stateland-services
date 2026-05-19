import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyQuoteCTA from "@/components/StickyQuoteCTA";

export const metadata: Metadata = {
  title: "Stateland Services | Landscaping & Garden Design, Northampton",
  description:
    "Professional landscaping, garden design, patio installation, fencing and lawn care services in Northampton and surrounding areas. Get a free quote today.",
  keywords: "landscaping Northampton, garden design, patio installation, fencing, lawn care, driveways",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyQuoteCTA />
      </body>
    </html>
  );
}
