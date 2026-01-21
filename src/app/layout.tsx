import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/context/LangContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://catchmeifyouseeme.com'),
  title: "Catch Me If You See Me – Wizualne Absurdy i Street Photo Album – Decydujący Moment | Niepozowane Kadry",
  description: "Kolekcja wizualnych absurdów i ulicznych 'mindfucków'. 10 lat, 10 000 km pieszo i momenty, gdy rzeczywistość potyka się o własne nogi. Zamów album fizyczny.",
  openGraph: {
    images: '/opengraph-image.jpeg',
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-black selection:bg-black selection:text-white`}
      >
        <LangProvider>
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
