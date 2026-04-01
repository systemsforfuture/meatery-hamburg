"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MotionWrapper from "./motion-wrapper";

const reviews = [
  {
    name: "Stefan B.",
    date: "vor 2 Wochen",
    stars: 5,
    text: "Das Dry-Aged Ribeye war phenomenal. Perfekt medium-rare, dazu der Süßkartoffel-Gratin — Spitzenklasse. Kommen definitiv wieder.",
    initials: "SB",
  },
  {
    name: "Laura K.",
    date: "vor 1 Monat",
    stars: 5,
    text: "Die Cocktails an der Botanist Bar sind die besten in Hamburg. Dazu noch das Ambiente — perfekt für Date Night. Absolute Empfehlung!",
    initials: "LK",
  },
  {
    name: "Marcus H.",
    date: "vor 3 Wochen",
    stars: 5,
    text: "Der Botanist Burger ist der beste Burger den ich je gegessen habe. Die Trüffel-Aioli und das Wagyu Patty — unglaublich gut.",
    initials: "MH",
  },
  {
    name: "Claudia F.",
    date: "vor 1 Woche",
    stars: 5,
    text: "Service auf höchstem Niveau. Das Personal ist aufmerksam ohne aufdringlich zu sein. Essen, Wein, Atmosphäre — alles stimmig.",
    initials: "CF",
  },
  {
    name: "Timo S.",
    date: "vor 2 Monaten",
    stars: 5,
    text: "Sind extra aus Blankenese gekommen weil mir ein Freund Vokuhila empfohlen hat. Hat sich absolut gelohnt — bestes Restaurant-Erlebnis in Hamburg.",
    initials: "TS",
  },
  {
    name: "Andrea M.",
    date: "vor 3 Tagen",
    stars: 5,
    text: "Das Pasta Truffle Gericht ist ein Traum. Frische Tagliatelle mit echtem Trüffel — so einfach und so perfekt. Unser neues Lieblingsrestaurant!",
    initials: "AM",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-[#D4A574]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-rotate every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Show 2 reviews at a time on desktop, 1 on mobile
  const visibleReviews = [
    reviews[activeIndex],
    reviews[(activeIndex + 1) % reviews.length],
  ];

  return (
    <section id="bewertungen" className="py-24 md:py-32 bg-[#0D0D0D]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <MotionWrapper className="text-center mb-16">
          <p className="text-[#D4A574] tracking-[0.3em] uppercase text-sm mb-4">
            Kundenstimmen
          </p>
          <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl font-bold mb-4">
            Was unsere <span className="text-gold-gradient">Kunden</span> sagen
          </h2>
          <div className="divider-gold w-20 mx-auto mt-6" />

          {/* Google Rating */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="flex items-center gap-1 px-4 py-2 bg-[#141414] border border-[#1E1E1E] rounded-full">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span className="text-[#F5F5F5] font-bold text-lg">4.9</span>
              <Stars count={5} />
              <span className="text-[#888] text-sm ml-1">89 Bewertungen</span>
            </div>
          </div>
        </MotionWrapper>

        {/* Carousel */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="wait">
              {visibleReviews.map((review, i) => (
                <motion.div
                  key={`${review.name}-${activeIndex}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`p-8 bg-[#141414] border border-[#1E1E1E] ${i === 1 ? "hidden md:block" : ""}`}
                >
                  {/* Quote mark */}
                  <div className="text-[#D4A574]/20 text-6xl font-[var(--font-playfair)] leading-none mb-2">
                    &ldquo;
                  </div>

                  {/* Text */}
                  <p className="text-[#CCCCCC] leading-relaxed mb-8 text-lg">
                    {review.text}
                  </p>

                  {/* Author + Stars */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4A574] to-[#B8895A] flex items-center justify-center">
                        <span className="text-[#0A0A0A] font-bold text-sm">
                          {review.initials}
                        </span>
                      </div>
                      <div>
                        <span className="font-medium text-sm block">{review.name}</span>
                        <span className="text-[#666] text-xs">{review.date}</span>
                      </div>
                    </div>
                    <Stars count={review.stars} />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? "bg-[#D4A574] w-6"
                    : "bg-[#333] hover:bg-[#555]"
                }`}
                aria-label={`Review ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
