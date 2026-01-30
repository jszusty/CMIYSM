'use client';

import React from 'react';
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/Container";

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <div className="pt-32 pb-20">
                <Container>
                    <h1 className="text-4xl font-serif mb-12">Polityka Prywatności / Privacy Policy</h1>
                    <div className="prose max-w-none text-gray-700 space-y-8">

                        <section>
                            <h2 className="text-2xl font-bold mb-4">Dane osobowe (RODO/GDPR) / Personal Data</h2>
                            <p>Właścicielem strony i administratorem danych jest: <strong>Jacek Szust</strong> (NIP: 8992307383).</p>
                            <p className="text-gray-600 italic border-b pb-4 mb-4">The owner of the website and data administrator is: <strong>Jacek Szust</strong> (Tax ID: 8992307383).</p>

                            <p>Twoje dane (imię, adres, email) są przetwarzane wyłącznie w celu realizacji zamówienia (wysyłka) oraz wystawienia faktury. Nie udostępniam ich nikomu poza firmami niezbędnymi do realizacji zamówienia (kurier, Stripe, system księgowy).</p>
                            <p className="text-gray-600 italic">Your data (name, address, email) is processed solely for the purpose of fulfilling the order (shipping) and issuing an invoice. I do not share it with anyone except the companies necessary to fulfill the order (courier, Stripe, accounting system).</p>
                        </section>

                        <div className="mt-8 pt-8 border-t">
                            <p className="text-sm text-gray-500">
                                Pełny regulamin sklepu dostępny jest tutaj: <a href="/terms" className="underline hover:text-black">Regulamin / Terms of Service</a>
                            </p>
                        </div>
                    </div>
                </Container>
            </div>
            <Footer />
        </main>
    );
}
