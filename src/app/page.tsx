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
    </main>
  );
}
