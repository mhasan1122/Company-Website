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
      <section className="relative pt-32 pb-16 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(200,16,46,0.06),transparent)]" />
        <div className="max-w-7xl mx-auto px-6 text-center relative">
          <span className="inline-block text-accent text-xs font-heading font-semibold tracking-[0.2em] uppercase mb-4 px-3 py-1 rounded-full border border-accent/20 bg-accent/5">
            Get In Touch
          </span>
          <h1
            className="font-heading font-bold text-gray-900 mb-4 leading-tight"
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
              <div className="p-6 rounded-2xl border border-gray-200 bg-white shadow-sm">
                <h3 className="font-heading font-semibold text-gray-900 text-lg mb-5">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <a
                    href="mailto:info@kawaiibd.com"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                      <Mail size={18} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-white/40 text-xs font-body mb-0.5">Email</p>
                      <p className="text-gray-900 text-sm font-body group-hover:text-accent transition-colors">
                        info@kawaiibd.com
                      </p>
                    </div>
                  </a>
                  <a
                    href="tel:+880255123797"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                      <Phone size={18} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs font-body mb-0.5">Phone</p>
                      <p className="text-gray-900 text-sm font-body group-hover:text-accent transition-colors">
                        +880 2-55123797
                      </p>
                    </div>
                  </a>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                      <MapPin size={18} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs font-body mb-0.5">Office</p>
                      <p className="text-gray-900 text-sm font-body leading-relaxed">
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
                    <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center shrink-0 group-hover:bg-green-500/20 transition-colors">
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

              {/* Map placeholder */}
              <div className="rounded-2xl overflow-hidden border border-gray-200 h-56 bg-gray-50 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin size={32} className="text-accent mx-auto mb-2" />
                    <p className="text-white/50 text-sm font-body">Banasree, Rampura</p>
                    <p className="text-white/30 text-xs font-body">Dhaka, Bangladesh</p>
                  </div>
                </div>
              </div>

              {/* Quick response promise */}
              <div className="p-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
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
