"use client";

import MotionWrapper from "./motion-wrapper";

export default function Footer() {
  return (
    <footer className="bg-[#050505]">
      {/* CTA Banner */}
      <MotionWrapper>
        <div className="relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-6 py-20 text-center relative z-10">
            <p className="text-[#D4A574] tracking-[0.3em] uppercase text-sm mb-4">
              Bereit?
            </p>
            <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl font-bold mb-6">
              Dein neuer <span className="text-gold-gradient">Abend</span> wartet
            </h2>
            <p className="text-[#888] mb-10 max-w-md mx-auto">
              Reservieren Sie jetzt Ihren Tisch und erleben Sie Fine Dining in Hamburg.
              Reservierung empfohlen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/4930123456789?text=Hallo%2C%20ich%20möchte%20einen%20Termin%20buchen."
                className="btn-shine inline-flex items-center justify-center gap-3 px-10 py-4 bg-[#D4A574] text-[#0A0A0A] font-semibold tracking-wider uppercase text-sm hover:bg-[#E0B88A] transition-all duration-300 gold-glow-hover"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Reservieren
              </a>
              <a
                href="tel:+4940987654321"
                className="inline-flex items-center justify-center gap-3 px-10 py-4 border border-[#D4A574]/30 text-[#D4A574] font-medium tracking-wider uppercase text-sm hover:border-[#D4A574] hover:bg-[#D4A574]/5 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                040 / 987 654 321
              </a>
            </div>
          </div>
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#D4A574] blur-[200px]" />
          </div>
        </div>
      </MotionWrapper>

      <div className="divider-gold" />

      {/* Bottom bar */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-[var(--font-playfair)] text-xl tracking-wide">
            <span className="text-[#D4A574]">MEAT</span>
            <span className="text-[#F5F5F5]">ERY</span>
          </div>

          <div className="flex gap-8">
            <a href="#" className="text-[#666] text-sm hover:text-[#D4A574] transition-colors">
              Impressum
            </a>
            <a href="#" className="text-[#666] text-sm hover:text-[#D4A574] transition-colors">
              Datenschutz
            </a>
            <a href="#" className="text-[#666] text-sm hover:text-[#D4A574] transition-colors">
              AGB
            </a>
          </div>

          <p className="text-[#333] text-xs">
            © {new Date().getFullYear()} meatery Hamburg
          </p>
        </div>
      </div>
    </footer>
  );
}
