import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LoadingScreen from "@/components/ui/LoadingScreen";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import CookieBanner from "@/components/ui/CookieBanner";

export const metadata: Metadata = {
  metadataBase: new URL("https://kawaiibd.com"),
  title: {
    default: "Kawaii Advanced Technology & Solution Ltd. — Quality Innovation is the Key",
    template: "%s | Kawaii Tech",
  },
  description:
    "Kawaii Advanced Technology & Solution Ltd. is a global software development and IT consulting company based in Dhaka, Bangladesh. We build custom software, mobile apps, AI solutions, and more.",
  keywords: [
    "software development Bangladesh",
    "custom software Dhaka",
    "mobile app development",
    "IT consulting Bangladesh",
    "web development",
    "AI machine learning",
    "cloud devops",
    "Kawaii Tech",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kawaiibd.com",
    siteName: "Kawaii Advanced Technology & Solution Ltd.",
    title: "Kawaii Advanced Technology & Solution Ltd.",
    description: "Quality Innovation is the Key — Custom software development, IT consulting, and digital transformation delivered globally from Dhaka, Bangladesh.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Kawaii Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kawaii Advanced Technology & Solution Ltd.",
    description: "Quality Innovation is the Key",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Kawaii Advanced Technology & Solution Ltd.",
              url: "https://kawaiibd.com",
              logo: "https://kawaiibd.com/logo.png",
              description: "Quality Innovation is the Key",
              address: {
                "@type": "PostalAddress",
                streetAddress: "H-11 (2nd Floor), Block-B, Main Road, Banasree, Rampura",
                addressLocality: "Dhaka",
                addressCountry: "BD",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+880-2-55123797",
                email: "info@kawaiibd.com",
                contactType: "customer service",
              },
              foundingDate: "2020",
              sameAs: ["#", "#", "#", "#"],
            }),
          }}
        />
      </head>
      <body
        className="font-body bg-primary text-text antialiased"
        suppressHydrationWarning
      >
        <LoadingScreen />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <CookieBanner />
      </body>
    </html>
  );
}
