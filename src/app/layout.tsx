import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "meatery restaurant & botanist bar | Hamburg",
  description:
    "Erstklassige Küche trifft auf handgemixte Cocktails. Das meatery in Hamburg — Reservieren Sie jetzt.",
  openGraph: {
    title: "meatery restaurant & botanist bar | Hamburg",
    description: "Erstklassige Küche trifft auf handgemixte Cocktails in Hamburg.",
    type: "website",
    locale: "de_DE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${cormorant.variable} ${sourceSans.variable}`}>
      <body className="min-h-screen bg-[#0D0D0D] text-[#EAEAEA] grain">
        {children}
      </body>
    </html>
  );
}
