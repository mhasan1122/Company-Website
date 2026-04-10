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
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 sm:pt-24 bg-white">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#FFE8EC] to-white" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_-15%,rgba(200,16,46,0.14),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_80%_60%,rgba(227,24,55,0.08),transparent_50%)]" />
      <HeroParticles />

      {/* Glow orbs — stronger accent wash */}
      <div className="absolute top-1/4 left-[12%] w-[28rem] h-[28rem] bg-accent/14 rounded-full blur-3xl pointer-events-none motion-safe:animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-[10%] w-[26rem] h-[26rem] bg-violet/12 rounded-full blur-3xl pointer-events-none motion-safe:animate-pulse-slow [animation-delay:1.2s]" />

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
          className="font-heading font-bold text-gray-900 leading-tight mb-6"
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
          <span className="text-gray-700">delivered globally from Dhaka, Bangladesh.</span>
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
              className="px-3 py-1 rounded-full bg-gray-100 border border-gray-200 text-gray-500 text-xs font-body"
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
        <span className="text-gray-400 text-xs font-body tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} className="text-gray-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
