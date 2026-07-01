import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Roboto, Nanum_Gothic } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import { CartProvider } from "@/context/CartContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const nanumGothic = Nanum_Gothic({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-nanum-gothic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tarneit Fresh Meats - Premium Halal Meats",
  description: "Your trusted source for premium halal meats in Tarneit. Fresh, locally sourced meats cut by expert butchers.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${roboto.variable} ${nanumGothic.variable} font-sans bg-brand-surface text-brand-neutral antialiased selection:bg-brand-primary selection:text-white`}>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  );
}
