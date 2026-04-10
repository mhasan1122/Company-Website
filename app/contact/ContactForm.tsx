"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, Loader2 } from "lucide-react";

const projectTypes = [
  "Custom Software Development",
  "Mobile App Development",
  "Web Development",
  "AI & Machine Learning",
  "Cloud & DevOps",
  "IT Consulting",
  "Other",
];

const budgetRanges = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000 – $100,000",
  "$100,000+",
  "Not sure yet",
];

type FormState = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [formState, setFormState] = useState<FormState>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("loading");
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1500));
    setFormState("success");
  };

  if (formState === "success") {
    return (
      <motion.div
        className="h-full flex flex-col items-center justify-center p-10 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mb-4">
          <CheckCircle2 size={32} className="text-emerald-400" />
        </div>
        <h3 className="font-heading font-bold text-white text-xl mb-2">Message Sent!</h3>
        <p className="text-white/50 text-sm font-body leading-relaxed max-w-sm">
          Thank you for reaching out. We&apos;ll review your project details and get back to you within 24 hours.
        </p>
        <button
          onClick={() => setFormState("idle")}
          className="mt-6 text-accent text-sm font-body hover:underline"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <div className="p-6 md:p-8 rounded-2xl border border-gray-200 bg-white shadow-sm">
      <h2 className="font-heading font-bold text-gray-900 text-xl mb-2">Tell Us About Your Project</h2>
      <p className="text-muted text-sm font-body mb-8">
        Fill in the details below and we&apos;ll get back to you with a free consultation.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="name" className="block text-white/60 text-xs font-body font-medium mb-2 uppercase tracking-wide">
              Full Name *
            </label>
            <input
              id="name"
              type="text"
              required
              placeholder="Your name"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 text-sm font-body placeholder:text-gray-400 focus:outline-none focus:border-accent/50 focus:bg-white transition-all duration-200"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-gray-600 text-xs font-body font-medium mb-2 uppercase tracking-wide">
              Email Address *
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="you@company.com"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 text-sm font-body placeholder:text-gray-400 focus:outline-none focus:border-accent/50 focus:bg-white transition-all duration-200"
            />
          </div>
        </div>

        <div>
          <label htmlFor="phone" className="block text-gray-600 text-xs font-body font-medium mb-2 uppercase tracking-wide">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+880 1XX XXXX XXXX"
            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 text-sm font-body placeholder:text-gray-400 focus:outline-none focus:border-accent/50 focus:bg-white transition-all duration-200"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="project-type" className="block text-gray-600 text-xs font-body font-medium mb-2 uppercase tracking-wide">
              Project Type *
            </label>
            <select
              id="project-type"
              required
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 text-sm font-body focus:outline-none focus:border-accent/50 focus:bg-white transition-all duration-200 appearance-none"
            >
              <option value="" className="bg-white">Select type...</option>
              {projectTypes.map((t) => (
                <option key={t} value={t} className="bg-white">{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="budget" className="block text-gray-600 text-xs font-body font-medium mb-2 uppercase tracking-wide">
              Budget Range
            </label>
            <select
              id="budget"
              className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 text-sm font-body focus:outline-none focus:border-accent/50 focus:bg-white transition-all duration-200 appearance-none"
            >
              <option value="" className="bg-white">Select range...</option>
              {budgetRanges.map((r) => (
                <option key={r} value={r} className="bg-white">{r}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-gray-600 text-xs font-body font-medium mb-2 uppercase tracking-wide">
            Project Details *
          </label>
          <textarea
            id="message"
            required
            rows={5}
            placeholder="Tell us about your project — what are you building, what problem does it solve, and what's your timeline?"
            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 text-sm font-body placeholder:text-gray-400 focus:outline-none focus:border-accent/50 focus:bg-white transition-all duration-200 resize-none leading-relaxed"
          />
        </div>

        <button
          type="submit"
          disabled={formState === "loading"}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-accent to-violet text-white font-heading font-semibold text-sm hover:opacity-90 hover:shadow-[0_0_30px_rgba(200,16,46,0.3)] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300"
        >
          {formState === "loading" ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send size={16} />
              Send Message
            </>
          )}
        </button>

        <p className="text-center text-gray-400 text-xs font-body">
          By submitting, you agree to our Privacy Policy. No spam, ever.
        </p>
      </form>
    </div>
  );
}
