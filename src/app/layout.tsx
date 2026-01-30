import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from '@next/third-parties/google';
import "./globals.css";
import { LangProvider } from "@/context/LangContext";
import CookieBanner from "@/components/CookieBanner";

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
  title: 'Catch Me If You See Me – Album Fotograficzny | Jacek Szust',
  description: 'Album laureata konkursów Leica i Pix.house. Miejskie narracje, ulotne emocje i magia zwyczajności w obiektywie Jacka Szusta.',

  openGraph: {
    title: 'Catch Me If You See Me – Album Fotograficzny',
    description: 'Odkryj miejskie narracje i magię zwyczajności. Limitowana edycja albumu Jacka Szusta.',
    url: 'https://www.catchmeifyouseeme.com',
    siteName: 'Jacek Szust Photography',
    images: [
      {
        url: 'https://www.catchmeifyouseeme.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Okładka albumu Catch Me If You See Me',
      },
    ],
    locale: 'pl_PL',
    alternateLocale: ['en_US'],
    type: 'book',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Catch Me If You See Me – Album',
    description: 'Album fotograficzny laureata konkursów Leica. Zobacz więcej.',
    images: ['https://www.catchmeifyouseeme.com/og-image.jpg'],
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-black selection:bg-black selection:text-white`}
      >
        <LangProvider>
          {children}
          <CookieBanner />
        </LangProvider>
      </body>
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID as string} />
    </html>
  );
}
