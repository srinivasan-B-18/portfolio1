
import {
  Press_Start_2P,
  Manrope,
  Big_Shoulders_Inline,
  Londrina_Outline,
} from "next/font/google";

import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
  display: "swap",
});

const londrina = Londrina_Outline({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-londrina",
  display: "swap",
});

const manrope = Manrope({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const bigShouldersInline = Big_Shoulders_Inline({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-big-shoulders-inline",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://krypton-rose.vercel.app"),

  title: {
    default: "KRYPTON Web Studio | Web Design & Development",
    template: "%s | KRYPTON Web Studio",
  },

  description:
    "KRYPTON Web Studio creates modern, responsive and high-performance websites for businesses, startups and brands worldwide. Explore our web design and development services.",

  applicationName: "KRYPTON Web Studio",

  keywords: [
    "KRYPTON Web Studio",
    "web development",
    "website design",
    "freelance web developer",
    "Next.js developer",
    "business website development",
    "responsive website design",
    "Web studio",
  ],

  authors: [{ name: "KRYPTON Web Studio" }],
  creator: "KRYPTON Web Studio",
  publisher: "KRYPTON Web Studio",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "KRYPTON Web Studio | Build Your Web Presence",
    description:
      "We design and develop modern Web experiences for businesses worldwide.",
    url: "https://krypton-rose.vercel.app",
    siteName: "KRYPTON Web Studio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "KRYPTON Web Studio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "KRYPTON Web Studio",
    description:
      "Modern website design and development for businesses worldwide.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`
          ${pressStart.variable}
          ${manrope.className}
          ${bigShouldersInline.variable}
          ${londrina.variable}
          cursor-none
        `}
      >
        <Navbar />
        <CustomCursor />
        {children}
        <Footer />
      </body>
    </html>
  );
}