"use client";

export default function Marquee() {
  const text = "FINE DINING · HAMBURG · SEIT 2019 · CRAFT COCKTAILS · ";
  const repeated = text.repeat(6);

  return (
    <div className="overflow-hidden py-6 bg-[#0A0A0A] border-y border-[#1E1E1E]">
      <div className="flex whitespace-nowrap animate-marquee">
        <span className="font-[var(--font-playfair)] text-6xl md:text-8xl font-bold tracking-wider text-transparent [-webkit-text-stroke:1px_rgba(198,165,92,0.2)] select-none">
          {repeated}
        </span>
        <span className="font-[var(--font-playfair)] text-6xl md:text-8xl font-bold tracking-wider text-transparent [-webkit-text-stroke:1px_rgba(198,165,92,0.2)] select-none">
          {repeated}
        </span>
      </div>
    </div>
  );
}
