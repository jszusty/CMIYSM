import { Suspense } from 'react';
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Gallery } from "@/components/sections/Gallery";
import { ProductDetails } from "@/components/sections/ProductDetails";
import { AboutAuthor } from "@/components/sections/AboutAuthor";
import { Footer } from "@/components/sections/Footer";
import { PurchaseTracker } from "@/components/PurchaseTracker";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Suspense fallback={null}>
        <PurchaseTracker />
      </Suspense>
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <ProductDetails />
      <AboutAuthor />
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Book",
            "name": "Catch Me If You See Me",
            "author": {
              "@type": "Person",
              "name": "Jacek Szust"
            },
            "url": "https://catchmeifyouseeme.com",
            "offers": [
              {
                "@type": "Offer",
                "price": "229.00",
                "priceCurrency": "PLN",
                "availability": "https://schema.org/InStock",
                "url": "https://catchmeifyouseeme.com"
              },
              {
                "@type": "Offer",
                "price": "89.00",
                "priceCurrency": "EUR",
                "availability": "https://schema.org/InStock",
                "url": "https://catchmeifyouseeme.com"
              },
              {
                "@type": "Offer",
                "price": "119.00",
                "priceCurrency": "USD",
                "availability": "https://schema.org/InStock",
                "url": "https://catchmeifyouseeme.com"
              }
            ]
          })
        }}
      />
    </main>
  );
}
