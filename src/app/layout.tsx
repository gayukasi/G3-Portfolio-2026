import type { Metadata } from "next";
import { Space_Grotesk, Instrument_Serif, Instrument_Sans, JetBrains_Mono, Playfair_Display, DM_Sans, Inconsolata, Onest } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { RAIL_BOOT } from "./work/railBoot";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inconsolata = Inconsolata({
  subsets: ["latin"],
  variable: "--font-inconsolata",
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
});

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Gayathri's Design magic ✨",
  description:
    "Independent design practice. Product design, visual craft & AI curiosity — building human experiences in the age of prompting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${instrumentSans.variable} ${dmSans.variable} ${playfair.variable} ${jetbrainsMono.variable} ${inconsolata.variable} ${onest.variable}`}
    >
      <body className="bg-[#0b0b0c] text-white antialiased" suppressHydrationWarning>
        {/* restore a collapsed case-study rail before paint (no flash) */}
        <Script id="rail-boot" strategy="beforeInteractive">{RAIL_BOOT}</Script>
        {/* Inflight review widget — preview deploys only, never the public gayakasi.com */}
        <Script id="inflight-widget" strategy="afterInteractive">{`
          (function () {
            var h = location.hostname;
            if (h === "gayakasi.com" || h === "www.gayakasi.com") return;
            var s = document.createElement("script");
            s.src = "https://inflight.co/widget.js";
            s.setAttribute("data-org", "typ7d8e6");
            s.async = true;
            document.head.appendChild(s);
          })();
        `}</Script>
        {children}
      </body>
    </html>
  );
}
