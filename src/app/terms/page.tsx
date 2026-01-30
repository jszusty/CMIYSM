'use client';

import React from 'react';
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/Container";

export default function TermsPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <div className="pt-32 pb-20">
                <Container>
                    <h1 className="text-4xl font-serif mb-12">Regulamin Sklepu / Terms and Conditions</h1>
                    <div className="prose max-w-none text-gray-700 space-y-8">

                        <section>
                            <h2 className="text-2xl font-bold mb-4">1. Sprzedawca / The Seller</h2>
                            <p>Właścicielem sklepu i sprzedawcą jest: <strong>Jacek Szust</strong><br />
                                Adres: ul. Jagodowa 4, 53-007 Wrocław<br />
                                NIP (Tax ID): 8992307383<br />
                                Email: jacekszust@fiksit.pl</p>

                            <p className="border-t pt-4 mt-4 text-gray-600 italic">
                                The owner of the shop and the seller is: <strong>Jacek Szust</strong><br />
                                Address: ul. Jagodowa 4, 53-007 Wrocław, Poland<br />
                                Tax ID (NIP): 8992307383<br />
                                Email: jacekszust@fiksit.pl
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-4">2. Płatności / Payments</h2>
                            <p>Płatności w sklepie są obsługiwane przez operatora Stripe. Akceptujemy płatności kartami płatniczymi oraz BLIK. Wszystkie transakcje są szyfrowane i bezpieczne.</p>
                            <p className="text-gray-600 italic">Payments are processed by Stripe. We accept credit/debit cards and BLIK. All transactions are encrypted and secure.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-4">3. Dostawa i Czas Realizacji / Shipping and Delivery Time</h2>
                            <p>Wysyłamy albumy na terenie Polski i Unii Europejskiej. Standardowy czas wysyłki wynosi do 3 dni roboczych. <strong>Wyjątek (Przedsprzedaż/Dodruk):</strong> Jeśli przy przycisku zakupu ("Kup teraz") podana jest konkretna data wysyłki (np. "Wysyłka kolejnej partii od 11 lutego"), to jest to termin wiążący. Zamawiając w takim trybie, akceptujesz wydłużony czas oczekiwania wynikający z harmonogramu druku.</p>
                            <p className="text-gray-600 italic">We ship albums to Poland and the European Union. Standard shipping time is up to 3 business days. <strong>Exception (Pre-order/Reprint):</strong> If a specific shipping date is displayed near the purchase button (e.g., "Next batch shipping from Feb 11"), that date applies. By ordering in this mode, you accept the extended waiting time due to the printing schedule.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-4">4. Zwroty (Prawo do odstąpienia od umowy) / Returns (Right of withdrawal)</h2>
                            <p>Jako konsument masz prawo zwrócić zakupiony towar bez podania przyczyny w ciągu 14 dni od momentu otrzymania przesyłki. Aby dokonać zwrotu:</p>
                            <ul className="list-disc pl-6 space-y-2 mb-4">
                                <li>Poinformuj mnie mailowo na adres: jacekszust@fiksit.pl.</li>
                                <li>Odeślij produkt w stanie nienaruszonym na mój adres (koszt wysyłki zwrotnej pokrywa kupujący).</li>
                                <li>Środki zwrócę niezwłocznie (maksymalnie w ciągu 14 dni) tą samą metodą płatności.</li>
                            </ul>

                            <div className="text-gray-600 italic">
                                <p>As a consumer, you have the right to return the purchased item without giving any reason within 14 days of receiving the shipment. To make a return:</p>
                                <ul className="list-disc pl-6 space-y-2">
                                    <li>Inform me via email at: jacekszust@fiksit.pl.</li>
                                    <li>Send the product back in unchanged condition to my address (return shipping cost is covered by the buyer).</li>
                                    <li>I will refund the money immediately (within 14 days maximum) using the original payment method.</li>
                                </ul>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-4">5. Reklamacje / Complaints</h2>
                            <p>Jeśli album dotrze uszkodzony, proszę o kontakt mailowy (najlepiej ze zdjęciem uszkodzenia). Uszkodzony egzemplarz wymienię na nowy na mój koszt lub zwrócę pieniądze.</p>
                            <p className="text-gray-600 italic">If the album arrives damaged, please contact me via email (preferably with a photo of the damage). I will replace the damaged copy with a new one at my expense or refund your money.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold mb-4">6. Dane osobowe (RODO/GDPR) / Personal Data</h2>
                            <p>Twoje dane (imię, adres, email) są przetwarzane wyłącznie w celu realizacji zamówienia (wysyłka) oraz wystawienia faktury. Nie udostępniam ich nikomu poza firmami niezbędnymi do realizacji zamówienia (kurier, Stripe, system księgowy).</p>
                            <p className="text-gray-600 italic">Your data (name, address, email) is processed solely for the purpose of fulfilling the order (shipping) and issuing an invoice. I do not share it with anyone except the companies necessary to fulfill the order (courier, Stripe, accounting system).</p>
                        </section>

                    </div>
                </Container>
            </div>
            <Footer />
        </main>
    );
}
