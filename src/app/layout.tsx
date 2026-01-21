import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Trade Minders Ltd | Premium Clothing, Jewelry & Furniture",
  description: "Discover premium clothing, footwear, furniture, carpets, lighting equipment, watches, and jewelry at Trade Minders Ltd. UK-based wholesale and retail excellence.",
  keywords: ["clothing", "footwear", "jewelry", "furniture", "watches", "lighting", "UK wholesale", "retail"],
  authors: [{ name: "Trade Minders Ltd" }],
  openGraph: {
    title: "Trade Minders Ltd | Premium Lifestyle Products",
    description: "Premium wholesale and retail destination for clothing, footwear, furniture, and more.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black`}
      >
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#000',
              color: '#fff',
              borderRadius: '0px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              fontSize: '11px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            },
          }}
        />
      </body>
    </html>
  );
}
