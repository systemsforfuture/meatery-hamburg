"use client";

import Image from "next/image";
import MotionWrapper from "./motion-wrapper";

const team = [
  { name: "Chef Marco", role: "Küchenchef", image: "/team-1.jpg" },
  { name: "Sous Chef Leo", role: "Sous Chef", image: "/team-2.jpg" },
  { name: "Barchefin Nina", role: "Bar Manager", image: "/team-3.jpg" },
];

export default function About() {
  return (
    <section id="ueber-uns" className="py-24 md:py-32 bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <MotionWrapper animation="slideLeft">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/about.jpg"
                alt="meatery Restaurant Interior"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-4 border border-[#D4A574]/20" />
            </div>
          </MotionWrapper>

          {/* Right: Text */}
          <MotionWrapper animation="slideRight">
            <p className="text-[#D4A574] tracking-[0.3em] uppercase text-sm mb-4">
              Unsere Geschichte
            </p>
            <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl font-bold mb-6">
              Über <span className="text-gold-gradient">Uns</span>
            </h2>
            <div className="divider-gold w-16 mb-8" />
            <p className="text-[#888] leading-relaxed mb-4">
              Seit 2019 steht das meatery für erstklassige Küche im Herzen von
              Hamburg. Unser Restaurant verbindet kulinarische Exzellenz mit modernem
              Genuss — in einem Ambiente das begeistert.
            </p>
            <p className="text-[#888] leading-relaxed mb-8">
              Jedes Gericht ist ein Kunstwerk. Jeder Abend ein Erlebnis.
              Wir nehmen uns Zeit für Sie und Ihren Abend — weil Genuss Zeit verdient.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: "5+", label: "Jahre Leidenschaft" },
                { value: "15K+", label: "Begeisterte Gäste" },
                { value: "4.9", label: "Google Rating" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-[#D4A574] text-3xl font-[var(--font-playfair)] font-bold">
                    {stat.value}
                  </div>
                  <div className="text-[#888] text-xs tracking-wider uppercase mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </MotionWrapper>
        </div>

        {/* Team */}
        <div className="mt-24">
          <MotionWrapper className="text-center mb-12">
            <h3 className="font-[var(--font-playfair)] text-3xl font-bold">
              Unser <span className="text-gold-gradient">Team</span>
            </h3>
          </MotionWrapper>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <MotionWrapper key={member.name} delay={i * 0.15}>
                <div className="group text-center">
                  <div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden border-2 border-[#1E1E1E] group-hover:border-[#D4A574]/50 transition-colors duration-500">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="200px"
                    />
                  </div>
                  <h4 className="font-[var(--font-playfair)] text-xl font-semibold">
                    {member.name}
                  </h4>
                  <p className="text-[#D4A574] text-sm tracking-wider uppercase">
                    {member.role}
                  </p>
                </div>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
