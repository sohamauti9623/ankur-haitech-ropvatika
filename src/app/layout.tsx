import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";
import { business } from "@/lib/site";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const tiro = Tiro_Devanagari_Hindi({
  variable: "--font-deva",
  subsets: ["devanagari"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ankur-nursery.vercel.app"),
  title: {
    default: `${business.name} — ${business.tagline}`,
    template: `%s · ${business.name}`,
  },
  description:
    "Ankur Haitech Ropvatika is Latur's largest plant nursery — flowers, fruit saplings, ornamental greens, and renowned Chandan (sandalwood) plants shipped across India.",
  keywords: [
    "plant nursery Latur",
    "Ankur Haitech Ropvatika",
    "sandalwood saplings",
    "chandan plant",
    "Khadgaon nursery",
    "buy plants Maharashtra",
  ],
  openGraph: {
    title: `${business.name} — ${business.tagline}`,
    description:
      "Flowers, fruit saplings, ornamental greens and renowned Chandan (sandalwood) plants from Latur's largest nursery.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f2e1c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${tiro.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ivory text-forest">{children}</body>
    </html>
  );
}
