import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bluevenusaesthetics.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Breast Implant Surgery in India | Plastic Surgeon Consultation",
    template: "%s | Blue Venus Aesthetics",
  },
  description:
    "Book a confidential plastic surgeon-led breast implant consultation in India. Learn about breast augmentation cost, implant options, recovery, safety, and natural-looking results.",
  keywords: [
    "breast implant India",
    "breast augmentation India",
    "breast implant Mumbai",
    "breast augmentation Mumbai",
    "breast implant surgery",
    "breast implant cost India",
    "plastic surgeon breast implant India",
    "breast enhancement clinic",
    "plastic surgeon India",
    "cosmetic surgeon India",
    "breast surgery consultation",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Breast Implant Surgery in India | Plastic Surgeon Consultation",
    description:
      "A plastic surgeon-led breast augmentation landing page for Indian patients seeking confidential consultation, cost guidance, and natural-looking outcomes.",
    url: siteUrl,
    siteName: "Blue Venus Aesthetics",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Breast Implant Surgery in India | Plastic Surgeon Consultation",
    description:
      "Book a private plastic surgeon-led breast implant consultation and explore safe, personalized breast augmentation options in India.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className={`${manrope.variable} ${cormorant.variable}`}>
        {children}
      </body>
    </html>
  );
}
