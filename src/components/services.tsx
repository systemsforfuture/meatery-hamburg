"use client";

import MotionWrapper, { StaggerContainer, StaggerItem } from "./motion-wrapper";

const categories = [
  {
    name: "Vorspeisen",
    items: [
      { title: "Tuna Tartare", desc: "Mit Avocado-Creme, Sesam & Wasabi-Mayo", price: "16" },
      { title: "Burrata", desc: "Auf gerösteten Tomaten, Basilikum-Pesto & Pinienkerne", price: "14" },
      { title: "Wagyu Carpaccio", desc: "Hauchdünn geschnitten, Trüffel-Vinaigrette, Parmesan", price: "22" },
    ],
  },
  {
    name: "Hauptgerichte",
    items: [
      { title: "Dry-Aged Ribeye 300g", desc: "28 Tage gereift, Kräuterbutter, Süßkartoffel-Gratin", price: "42", popular: true },
      { title: "Lachsfilet", desc: "Auf Zitronengras-Risotto, Miso-Glasur, Edamame", price: "32" },
      { title: "Botanist Burger", desc: "Wagyu Patty, Trüffel-Aioli, karamellisierte Zwiebeln", price: "24" },
      { title: "Pasta Truffle", desc: "Hausgemachte Tagliatelle, schwarzer Trüffel, Pecorino", price: "28" },
    ],
  },
  {
    name: "Desserts",
    items: [
      { title: "Crème Brûlée", desc: "Klassisch mit Tahiti-Vanille", price: "12" },
      { title: "Chocolate Fondant", desc: "Warmer Kern, Himbeer-Coulis, Vanilleeis", price: "14" },
    ],
  },
  {
    name: "Cocktails",
    items: [
      { title: "Botanist G&T", desc: "Hendrick's Gin, Fever-Tree, Gurke, Rosmarin", price: "14" },
      { title: "Meatery Old Fashioned", desc: "Woodford Reserve, Angostura, Orangenzeste", price: "16" },
      { title: "Espresso Martini", desc: "Ketel One Vodka, Kaffeelikör, frischer Espresso", price: "15" },
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-[#0D0D0D]">
      <div className="max-w-4xl mx-auto px-6">
        <MotionWrapper className="text-center mb-16">
          <p className="text-[#D4A574] tracking-[0.3em] uppercase text-sm mb-4">
            Unser Angebot
          </p>
          <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl font-bold mb-4">
            Die <span className="text-gold-gradient">Speisekarte</span>
          </h2>
          <div className="divider-gold w-20 mx-auto mt-6" />
        </MotionWrapper>

        <StaggerContainer className="space-y-16" staggerDelay={0.2}>
          {categories.map((cat) => (
            <StaggerItem key={cat.name}>
              <div>
                <h3 className="font-[var(--font-playfair)] text-2xl text-[#D4A574] mb-8 tracking-wider">
                  {cat.name}
                </h3>
                <div className="space-y-6">
                  {cat.items.map((item) => (
                    <div
                      key={item.title}
                      className={`group flex items-start justify-between gap-4 pb-6 border-b border-[#1E1E1E] hover:border-[#D4A574]/30 transition-colors duration-300 ${
                        "popular" in item ? "relative" : ""
                      }`}
                    >
                      {"popular" in item && (
                        <span className="absolute -top-3 right-0 px-3 py-1 bg-[#D4A574] text-[#0D0D0D] text-[10px] font-bold tracking-[0.15em] uppercase">
                          Chef&apos;s Pick
                        </span>
                      )}
                      <div className="flex-1">
                        <h4 className="font-[var(--font-playfair)] text-lg font-semibold group-hover:text-[#D4A574] transition-colors duration-300">
                          {item.title}
                        </h4>
                        <p className="text-[#888] text-sm mt-1">{item.desc}</p>
                      </div>
                      <div className="flex items-baseline gap-0.5 shrink-0 pt-1">
                        <span className="text-[#D4A574] text-xl font-[var(--font-playfair)] font-bold">
                          {item.price}
                        </span>
                        <span className="text-[#666] text-xs">€</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <MotionWrapper className="text-center mt-12">
          <p className="text-[#666] text-sm italic">
            Alle Preise inkl. MwSt. Allergene auf Anfrage.
          </p>
        </MotionWrapper>
      </div>
    </section>
  );
}
