// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Contoh Google Font

import "@/app/globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({ subsets: ["latin"] });

// 🚀 KONFIGURASI SEO GLOBAL (Sangat Penting)
export const metadata: Metadata = {
  title: {
    default: "ARVINDO - Cooling Services",
    template: "%s | Nama Produk" // Format otomatis untuk halaman lain
  },
  description: "Deskripsi singkat, padat, dan mengandung keyword utama untuk muncul di Google Search (Maks 160 char).",
  keywords: ["keyword 1", "keyword 2", "nextjs", "landing page"],
  openGraph: {
    title: "Nama Produk",
    description: "Deskripsi untuk share di Sosmed",
    type: "website",
    locale: "id_ID",
    url: "https://domainanda.com",
    siteName: "Nama Brand",
    images: [
      {
        url: "https://domainanda.com/og-image.jpg", // Taruh gambar ini di folder public
        width: 1200,
        height: 630,
        alt: "Preview Image",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
      <html lang="id">
        <body className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow pt-18 md:pt-24"> 
            {children}
          </main>

          <WhatsAppButton/>
          <Footer />
        </body>
      </html>
    );
  }