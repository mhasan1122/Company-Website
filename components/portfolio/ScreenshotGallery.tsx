"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ZoomIn } from "lucide-react";
import Lightbox from "@/components/ui/Lightbox";

interface Screenshot {
  src: string;
  alt: string;
  gradient: string;
}

interface ScreenshotGalleryProps {
  screenshots: Screenshot[];
}

export default function ScreenshotGallery({ screenshots }: ScreenshotGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const lightboxImages = screenshots.map((s) => ({ src: s.gradient, alt: s.alt }));

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {screenshots.map((screenshot, i) => (
          <motion.button
            key={i}
            className={`relative aspect-video rounded-none overflow-hidden border border-white/5 hover:border-accent/20 bg-gradient-to-br ${screenshot.gradient} group cursor-zoom-in shadow-square hover:shadow-square-accent transition-all duration-200`}
            onClick={() => openLightbox(i)}
            whileHover={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            aria-label={`View ${screenshot.alt}`}
          >
            {/* Grid overlay */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
              <ZoomIn size={24} className="text-white" />
            </div>
            <div className="absolute bottom-2 left-2 right-2">
              <span className="text-white/60 text-[10px] font-body">{screenshot.alt}</span>
            </div>
          </motion.button>
        ))}
      </div>

      <Lightbox
        images={lightboxImages}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}
