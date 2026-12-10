import { Press_Start_2P,Manrope,Big_Shoulders_Inline,Londrina_Outline } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
});

const londrina = Londrina_Outline({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-londrina",
});

const manrope = Manrope({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-manrope",
});

const bigShouldersInline = Big_Shoulders_Inline({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-big-shoulders-inline",
});

export const metadata = {
  title: "KRYPTON Digital Studio",
  description: "Creative digital experiences and web development.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${pressStart.variable} ${manrope.className} ${bigShouldersInline.variable} ${londrina.variable} cursor-none`}>
        <Navbar/>
        <CustomCursor/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}