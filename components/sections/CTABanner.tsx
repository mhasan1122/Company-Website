"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import GlowButton from "@/components/ui/GlowButton";

export default function CTABanner() {
  return (
    <section className="py-24 relative overflow-hidden bg-primary border-t border-white/5">
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none border border-accent/20 bg-accent/5 text-accent text-xs font-heading font-semibold mb-6">
            <Sparkles size={12} />
            Let&apos;s Build Something Great
          </div>

          <h2
            className="font-heading font-bold text-white mb-6 leading-tight"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}
          >
            Ready to Build{" "}
            <span className="text-accent">Something Great?</span>
          </h2>

          <p className="text-muted text-base md:text-lg font-body mb-10 max-w-xl mx-auto leading-relaxed">
            Tell us about your project and we&apos;ll get back to you within 24 hours with a free consultation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <GlowButton href="/contact" variant="primary" size="lg">
              Start Your Project Today
              <ArrowRight size={18} />
            </GlowButton>
            <GlowButton href="/portfolio" variant="ghost" size="lg">
              See Our Work First
            </GlowButton>
          </div>

          <p className="mt-6 text-muted/50 text-xs font-body">
            Free consultation · No commitment required · Response within 24h
          </p>
        </motion.div>
      </div>
    </section>
  );
}
