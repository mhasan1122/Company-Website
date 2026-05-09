import type { Metadata } from "next";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact — Let's Build Something Great",
  description:
    "Get in touch with Kawaii Tech. Tell us about your project and we'll get back to you within 24 hours.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(0,212,255,0.06),transparent)]" />
        <div className="max-w-7xl mx-auto px-6 text-center relative">
          <span className="inline-block text-accent text-xs font-heading font-semibold tracking-[0.2em] uppercase mb-4 px-3 py-1 rounded-none border border-accent/20 bg-accent/5">
            Get In Touch
          </span>
          <h1
            className="font-heading font-bold text-white mb-4 leading-tight"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)" }}
          >
            Let&apos;s Build{" "}
            <span className="text-gradient">Something Great</span>
          </h1>
          <p className="text-muted text-lg font-body max-w-xl mx-auto">
            Tell us about your project and we&apos;ll respond within 24 hours with a free consultation.
          </p>
        </div>
      </section>

      {/* Main contact section */}
      <section className="py-12 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form — takes 3/5 */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            {/* Info — takes 2/5 */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact info */}
              <div className="p-6 rounded-none border border-white/5 bg-surface/60 shadow-square">
                <h3 className="font-heading font-semibold text-white text-lg mb-5">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <a
                    href="mailto:info@kawaiibd.com"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-none bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                      <Mail size={18} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-white/40 text-xs font-body mb-0.5">Email</p>
                      <p className="text-white text-sm font-body group-hover:text-accent transition-colors">
                        info@kawaiibd.com
                      </p>
                    </div>
                  </a>
                  <a
                    href="tel:+880255123797"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-none bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                      <Phone size={18} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-white/40 text-xs font-body mb-0.5">Phone</p>
                      <p className="text-white text-sm font-body group-hover:text-accent transition-colors">
                        +880 2-55123797
                      </p>
                    </div>
                  </a>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-none bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                      <MapPin size={18} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-white/40 text-xs font-body mb-0.5">Office</p>
                      <p className="text-white text-sm font-body leading-relaxed">
                        H-11 (2nd Floor), Block-B,<br />
                        Main Road, Banasree, Rampura,<br />
                        Dhaka, Bangladesh
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/8801XXXXXXXXX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-none bg-green-500/10 border border-green-500/20 flex items-center justify-center shrink-0 group-hover:bg-green-500/20 transition-colors">
                      <MessageSquare size={18} className="text-green-400" />
                    </div>
                    <div>
                      <p className="text-white/40 text-xs font-body mb-0.5">WhatsApp</p>
                      <p className="text-green-400 text-sm font-body group-hover:text-green-300 transition-colors">
                        Chat with us now
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Map — Banasree, Rampura, Dhaka (OpenStreetMap embed) */}
              <div className="flex flex-col rounded-none overflow-hidden border border-white/5 h-56 md:h-64 bg-surface/60 shadow-square">
                <div className="relative flex-1 min-h-0">
                  <iframe
                    title="Kawaii Tech office — Banasree, Rampura, Dhaka, Bangladesh"
                    className="absolute inset-0 h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=90.4175%2C23.7575%2C90.4410%2C23.7730&layer=mapnik&marker=23.76525%2C90.42925"
                    allowFullScreen
                  />
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=H-11+Block-B+Main+Road+Banasree+Rampura+Dhaka+Bangladesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex shrink-0 items-center justify-center gap-2 py-2 px-3 bg-surface border-t border-white/10 text-accent text-xs font-body font-medium hover:bg-white/5 transition-colors"
                >
                  <MapPin size={14} className="shrink-0" aria-hidden />
                  Open in Google Maps
                </a>
              </div>

              {/* Quick response promise */}
              <div className="p-5 rounded-none border border-emerald-500/20 bg-emerald-500/5 shadow-square">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-none bg-emerald-400 animate-pulse" />
                  <span className="text-emerald-400 text-xs font-heading font-semibold">We&apos;re responsive</span>
                </div>
                <p className="text-white/50 text-xs font-body leading-relaxed">
                  We respond to all inquiries within <strong className="text-white/70">24 hours</strong> on business days. For urgent matters, reach us on WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
