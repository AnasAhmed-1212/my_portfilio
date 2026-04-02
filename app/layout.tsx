import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/main/Navbar";
import Footer from "@/components/main/Footer";
import Preloader from "@/components/main/Preloader";
import VisualEffects from "@/components/main/VisualEffects";

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Anas Ahmed Portfolio",
  description: "Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${displayFont.variable}`}
    >
      <body className="theme-shell font-body overflow-x-hidden overflow-y-scroll text-white antialiased">
        <Preloader />
        <VisualEffects />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
