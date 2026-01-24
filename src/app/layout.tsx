import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from '@next/third-parties/google';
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
  title: "Catch Me If You See Me – Album Fotograficzny | Jacek Szust",
  description: "Limitowana edycja albumu fotograficznego Catch Me If You See Me. Zamów wersję papierową z dostawą do domu. Odkryj historię uwiecznioną na papierze.",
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
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID as string} />
    </html>
  );
}
