"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import MotionWrapper from "./motion-wrapper";

const images = [
  { src: "/gallery-1.jpg", alt: "Barber cutting hair", span: "col-span-1 row-span-2" },
  { src: "/gallery-2.jpg", alt: "Classic barbershop", span: "col-span-1 row-span-1" },
  { src: "/gallery-3.jpg", alt: "Beard trim close-up", span: "col-span-1 row-span-1" },
  { src: "/gallery-4.jpg", alt: "Barbershop interior", span: "col-span-1 row-span-1" },
  { src: "/gallery-5.jpg", alt: "Hair styling", span: "col-span-1 row-span-2" },
  { src: "/gallery-6.jpg", alt: "Barber at work", span: "col-span-1 row-span-1" },
];

export default function Gallery() {
  return (
    <section id="galerie" className="py-24 md:py-32 bg-[#0D0D0D]">
      <div className="max-w-6xl mx-auto px-6">
        <MotionWrapper className="text-center mb-16">
          <p className="text-[#D4A574] tracking-[0.3em] uppercase text-sm mb-4">
            Einblicke
          </p>
          <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl font-bold mb-4">
            Unsere <span className="text-gold-gradient">Galerie</span>
          </h2>
          <div className="divider-gold w-20 mx-auto mt-6" />
        </MotionWrapper>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[240px]">
          {images.map((img, i) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative overflow-hidden group ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-[#0A0A0A]/0 group-hover:bg-[#0A0A0A]/30 transition-all duration-500" />
              <div className="absolute inset-0 border border-transparent group-hover:border-[#D4A574]/30 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
