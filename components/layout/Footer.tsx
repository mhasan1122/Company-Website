import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { FaLinkedin, FaFacebook, FaGithub, FaTwitter } from "react-icons/fa";

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/team" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Careers", href: "mailto:careers@kawaiibd.com" },
  { label: "Blog", href: "#" },
];

const serviceLinks = [
  { label: "Custom Software", href: "/services#custom-software" },
  { label: "Mobile Development", href: "/services#mobile-apps" },
  { label: "Web Development", href: "/services#web-development" },
  { label: "AI & Machine Learning", href: "/services#ai-ml" },
  { label: "Cloud & DevOps", href: "/services#cloud-devops" },
  { label: "IT Consulting", href: "/services#it-consulting" },
];

const resourceLinks = [
  { label: "Case Studies", href: "/portfolio" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Sitemap", href: "/sitemap.xml" },
];

const socialLinks = [
  { icon: FaLinkedin, href: "#", label: "LinkedIn" },
  { icon: FaFacebook, href: "#", label: "Facebook" },
  { icon: FaGithub, href: "#", label: "GitHub" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="mb-4 inline-block rounded-lg bg-white px-4 py-3 shadow-sm transition-opacity hover:opacity-95 w-fit"
              aria-label="Kawaii Engineering & Constructions Ltd. — Home"
            >
              <img
                src="/kawaii-logo.png"
                alt="Kawaii Engineering & Constructions Ltd."
                width={340}
                height={110}
                className="block h-12 sm:h-14 w-auto max-w-[260px] object-contain object-left"
                decoding="async"
              />
            </Link>
            <p className="text-gray-400 text-sm font-body leading-relaxed mb-6 max-w-xs">
              Quality Innovation is the Key. We build world-class software that shapes the future — delivered globally from Dhaka, Bangladesh.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent/30 hover:bg-accent/10 transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4">Company</h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 text-sm font-body hover:text-accent transition-colors duration-200 flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4">Services</h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 text-sm font-body hover:text-accent transition-colors duration-200 flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:info@kawaiibd.com"
                  className="flex items-start gap-2 text-gray-400 text-sm font-body hover:text-accent transition-colors"
                >
                  <Mail size={14} className="mt-0.5 shrink-0" />
                  info@kawaiibd.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+880255123797"
                  className="flex items-start gap-2 text-gray-400 text-sm font-body hover:text-accent transition-colors"
                >
                  <Phone size={14} className="mt-0.5 shrink-0" />
                  +880 2-55123797
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-gray-400 text-sm font-body">
                  <MapPin size={14} className="mt-0.5 shrink-0" />
                  <span>
                    H-11 (2nd Floor), Block-B, Main Road,<br />
                    Banasree, Rampura,<br />
                    Dhaka, Bangladesh
                  </span>
                </div>
              </li>
            </ul>
            <div className="mt-4 space-y-2">
              {resourceLinks.map((link) => (
                <div key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 text-sm font-body hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs font-body text-center sm:text-left">
            © 2025 Kawaii Advanced Technology & Solution Ltd. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs font-body">
            A proud sister concern of the <span className="text-gray-400">Kawaii Group</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
