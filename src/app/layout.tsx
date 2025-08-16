import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script'; // Mengimpor komponen Script dari Next.js

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ShoeShop',
  description: 'Toko Sepatu Modern',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head />
      <body>
        {/* Menggunakan next/script untuk memuat snap.js Midtrans */}
        <Script
          src="https://app.sandbox.midtrans.com/snap/snap.js"
          data-client-key="Mid-client-ZVlWIs4gbzGeOgKd" 
          strategy="beforeInteractive" // Memuat skrip sebelum halaman menjadi interaktif
        />
        <div className={inter.className}>{children}</div>
      </body>
    </html>
  );
}