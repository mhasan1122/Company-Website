import type { Metadata } from "next";
import PortfolioClient from "./PortfolioClient";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Portfolio — Our Work, Our Pride",
  description:
    "Explore the products, platforms, and experiences Kawaii Tech has built for clients across the globe.",
};

export default function PortfolioPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(200,16,46,0.08),transparent)]" />

        {/* Floating geometric shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[
            { size: 80, top: "15%", left: "8%", opacity: 0.08, delay: 0 },
            { size: 50, top: "60%", left: "3%", opacity: 0.05, delay: 0.5 },
            { size: 100, top: "20%", right: "5%", opacity: 0.06, delay: 1 },
            { size: 60, top: "70%", right: "10%", opacity: 0.07, delay: 0.3 },
          ].map((shape, i) => (
            <div
              key={i}
              className="absolute border border-accent/10 rounded-2xl animate-float"
              style={{
                width: shape.size,
                height: shape.size,
                top: shape.top,
                left: (shape as { left?: string }).left,
                right: (shape as { right?: string }).right,
                opacity: shape.opacity,
                animationDelay: `${shape.delay}s`,
                transform: `rotate(${i * 15}deg)`,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 text-center relative">
          <span className="inline-block text-accent text-xs font-heading font-semibold tracking-[0.2em] uppercase mb-4 px-3 py-1 rounded-full border border-accent/20 bg-accent/5">
            Case Studies
          </span>
          <h1
            className="font-heading font-bold text-gray-900 mb-6 leading-tight"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            Our Work,{" "}
            <span className="text-gradient">Our Pride</span>
          </h1>
          <p className="text-muted text-lg max-w-2xl mx-auto font-body leading-relaxed">
            Explore the products, platforms, and experiences we&apos;ve built for clients across the globe.
          </p>
        </div>
      </section>

      <PortfolioClient />
      <CTABanner />
    </>
  );
}
