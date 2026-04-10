"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import dynamic from "next/dynamic";
import GlowButton from "@/components/ui/GlowButton";

const HeroParticles = dynamic(() => import("@/components/canvas/HeroParticles"), {
  ssr: false,
});

const words = ["We Build Software", "That Shapes the Future"];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-[#0d1a3a] to-primary" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(0,212,255,0.08),transparent)]" />
      <HeroParticles />

      {/* Glow orbs */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-violet/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Floating badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/20 bg-accent/5 text-accent text-xs font-heading font-semibold tracking-wide mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Sparkles size={12} className="animate-pulse-slow" />
          Est. 2020 &nbsp;·&nbsp; Dhaka, Bangladesh
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="font-heading font-bold text-white leading-tight mb-6"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {words.map((line, lineIdx) => (
            <span key={lineIdx} className="block">
              {line.split(" ").map((word, wordIdx) => (
                <motion.span
                  key={wordIdx}
                  className="inline-block mr-[0.25em]"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.4 + lineIdx * 0.3 + wordIdx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {lineIdx === 0 && wordIdx === words[0].split(" ").length - 1 ? (
                    <span className="text-gradient">{word}</span>
                  ) : lineIdx === 1 && wordIdx >= 2 ? (
                    <span className="text-gradient">{word}</span>
                  ) : (
                    word
                  )}
                </motion.span>
              ))}
            </span>
          ))}
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-muted text-lg md:text-xl font-body max-w-2xl mx-auto leading-relaxed mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          Custom software development, IT consulting, and digital transformation —{" "}
          <span className="text-white/70">delivered globally from Dhaka, Bangladesh.</span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        >
          <GlowButton href="/portfolio" variant="primary" size="lg">
            View Our Work
            <ArrowRight size={18} />
          </GlowButton>
          <GlowButton href="/contact" variant="ghost" size="lg">
            Talk to an Expert
          </GlowButton>
        </motion.div>

        {/* Tech pills */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-2 mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.4 }}
        >
          {["React", "Next.js", "Flutter", "Python", "AWS", "AI/ML"].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/40 text-xs font-body"
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <span className="text-white/30 text-xs font-body tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} className="text-white/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
