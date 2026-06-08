import type { Metadata } from "next";
import { Lexend, Inter } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";
import { CurrencyProvider } from "@/context/CurrencyContext";
import CartDrawer from "@/components/CartDrawer";

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Pisire | Where Every Story Finds Its Flow",
  description: "Discover a curated sanctuary of premium guides and books designed for the modern professional.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${lexend.variable} ${inter.variable}`}>
      <body className="bg-slate-50 text-slate-900 antialiased" suppressHydrationWarning>
        <CurrencyProvider>
          <CartProvider>
            <Navbar />
            <CartDrawer />
            {children}
            <Footer />
          </CartProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
