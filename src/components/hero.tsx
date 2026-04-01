"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('/hero-bg.jpg')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/70 via-[#0D0D0D]/55 to-[#0D0D0D]/95" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div initial={{ width: 0 }} animate={{ width: "80px" }} transition={{ duration: 1, delay: 0.3 }} className="h-[1px] bg-[#D4A574] mx-auto mb-8" />

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="text-[#D4A574] tracking-[0.3em] uppercase text-sm mb-6">
          Restaurant &amp; Botanist Bar
        </motion.p>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }} className="font-[var(--font-playfair)] text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-[1.1]">
          <span className="text-gold-gradient">meatery</span>
          <br />
          <span className="text-[#EAEAEA] text-3xl md:text-4xl lg:text-5xl font-light tracking-wider">&amp; botanist bar</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.9 }} className="text-[#888] text-lg md:text-xl max-w-xl mx-auto mb-10 font-light">
          Erstklassige Küche trifft auf handgemixte Cocktails.
          <br className="hidden md:block" />
          Ihr Erlebnis in Hamburg.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.1 }} className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#kontakt" className="px-10 py-4 bg-[#D4A574] text-[#0D0D0D] font-semibold tracking-wider uppercase text-sm hover:bg-[#E0B88A] transition-all duration-300 gold-glow-hover">
            Tisch Reservieren
          </a>
          <a href="#services" className="px-10 py-4 border border-[#D4A574]/30 text-[#D4A574] font-medium tracking-wider uppercase text-sm hover:border-[#D4A574] hover:bg-[#D4A574]/5 transition-all duration-300">
            Speisekarte
          </a>
        </motion.div>

        <motion.div initial={{ width: 0 }} animate={{ width: "80px" }} transition={{ duration: 1, delay: 1.3 }} className="h-[1px] bg-[#D4A574] mx-auto mt-12" />
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[#888] text-xs tracking-[0.2em] uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-[1px] h-8 bg-gradient-to-b from-[#D4A574] to-transparent" />
      </motion.div>
    </section>
  );
}
