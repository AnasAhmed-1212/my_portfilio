import type { Metadata } from "next";
import "./globals.css";
import ClientLayoutChrome from "./ClientLayoutChrome";
import Footer from "@/components/main/Footer";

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
    <html lang="en">
      <body className="theme-shell font-body overflow-x-hidden overflow-y-scroll text-white antialiased">
        <ClientLayoutChrome />
        {children}
        <Footer />
      </body>
    </html>
  );
}
