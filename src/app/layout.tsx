import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Spotfree Property Management | Professional Cleaning Services in Melbourne",
  description: "Spotfree Property Services is a trusted commercial cleaning company based in Melbourne, Australia, offering tailored solutions for commercial, industrial, and residential clients.",
  keywords: [
    "commercial cleaning", 
    "industrial cleaning", 
    "specialized cleaning", 
    "residential cleaning", 
    "property management", 
    "office cleaning", 
    "Melbourne", 
    "Victoria", 
    "NSW", 
    "South Australia"
  ],
  openGraph: {
    title: "Spotfree Property Management | Professional Cleaning Services",
    description: "Trusted, high-quality, and tailored cleaning solutions for commercial and industrial clients across Victoria, NSW, and South Australia.",
    url: "https://www.spotfreepropertymanagement.com.au",
    siteName: "Spotfree Property Management",
    images: [
      {
        // Remember to replace this with your actual image URL
        url: 'https://www.spotfreepropertymanagement.com.au/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Spotfree Property Management | Professional Cleaning Services",
    description: "Trusted cleaning for businesses and homes in Melbourne and beyond.",
    // Remember to replace this with your actual image URL
    images: ['https://www.spotfreepropertymanagement.com.au/twitter-image.jpg'],
  },
  alternates: {
    canonical: "https://www.spotfreepropertymanagement.com.au",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}