Spec Driven Design: Catch Me If You See Me
Dokument Wersja: 1.0 Autor: System Architect Data: 2024-05-22 Status: Ready for Development

1. Project Overview
Celem projektu jest stworzenie minimalistycznej, wysokowydajnej platformy e-commerce typu "Single Page" pod domeną catchmeifyouseeme.com. Strona służy do sprzedaży ekskluzywnego, fizycznego albumu fotografii ulicznej.

Kluczowe założenia biznesowe:

Maksymalna prostota procesu zakupowego (One-click to checkout).

Estetyka "High-end Art Gallery" – zdjęcia są najważniejsze.

Automatyzacja obsługi zamówień poprzez powiadomienia email do administratora.

Pełna dwujęzyczność (PL/EN) dla zasięgu międzynarodowego.

2. Tech Stack Selection
Zastosowano podejście KISS (Keep It Simple, Stupid) z wykorzystaniem technologii Serverless dla minimalizacji kosztów utrzymania i maksymalnej skalowalności.

Frontend framework: Next.js (App Router).

Uzasadnienie: Doskonała optymalizacja SEO, łatwa obsługa API Routes (backend-for-frontend) oraz wbudowana optymalizacja obrazów (next/image), co jest kluczowe dla portfolio fotograficznego.

Styling: Tailwind CSS.

Uzasadnienie: Szybkość developmentu, łatwość w utrzymaniu spójnego, minimalistycznego designu i responsywności.

Backend & Database: Firebase (Firestore + Cloud Functions).

Uzasadnienie: Firestore idealnie nadaje się do przechowywania prostych rekordów zamówień (NoSQL). Firebase Hosting zapewnia szybkie dostarczanie treści statycznych.

Płatności: Stripe Checkout.

Uzasadnienie: Bezpieczeństwo, obsługa wielu metod płatności, gotowy UI (Hosted Page), łatwa obsługa webhoków.

Email: Nodemailer (wewnątrz Cloud Functions).

Uzasadnienie: Prosta biblioteka do wysyłki maili transakcyjnych przez SMTP (np. Gmail) po zdarzeniu backendowym.

3. Database Schema (Firestore)
Baza danych będzie zawierać jedną główną kolekcję: orders.

Kolekcja: orders

Dokumenty tworzone automatycznie przez Webhook po pomyślnej płatności.

TypeScript
interface OrderSchema {
  id: string;                 // Unikalny ID dokumentu (tożsamy z Stripe Session ID lub auto-gen)
  stripeSessionId: string;    // ID sesji Stripe (do weryfikacji i unikania duplikatów)
  amountTotal: number;        // Kwota (np. 15000 dla 150.00 PLN)
  currency: string;           // 'pln' lub 'usd/eur'
  status: 'paid';             // Status płatności
  customerDetails: {
    email: string;            // Email klienta ze Stripe
    name: string;             // Imię i nazwisko
    address: {                // Adres wysyłki pobrany ze Stripe
      line1: string;
      city: string;
      postal_code: string;
      country: string;
    };
  };
  createdAt: Timestamp;       // Server timestamp
  language: 'pl' | 'en';      // Język, w którym dokonano zakupu (opcjonalnie)
}
4. API & Serverless Functions
Logika backendowa zaimplementowana jako Next.js API Routes (deployowane jako Firebase Functions lub Vercel Functions).

A. Endpoint: POST /api/create-checkout-session

Inicjuje proces płatności.

Input: { quantity: 1, locale: 'pl' | 'en' }

Logic:

Tworzy sesję Stripe Checkout.

Ustawia success_url i cancel_url na domenę sklepu.

Wymaga od klienta podania adresu wysyłki w formularzu Stripe (billing_address_collection: 'required', shipping_address_collection: { allowed_countries: [...] }).

Output: { sessionId: string, url: string }

B. Endpoint: POST /api/webhook

Główny punkt integracji logicznej.

Trigger: Zdarzenie Stripe checkout.session.completed.

Security: Weryfikacja podpisu Stripe (Stripe Signature) w nagłówku, aby zapobiec fałszywym żądaniom.

Logic:

Parsuje body requestu (wymagany raw-body).

Weryfikuje typ zdarzenia.

Pobiera dane klienta i zamówienia z sesji.

Zapis do DB: Tworzy nowy dokument w kolekcji orders w Firestore.

Powiadomienie Email:

Używa nodemailer do wysłania wiadomości na adres jszust@gmail.com.

Temat: "Nowe zamówienie: Catch Me If You See Me".

Treść: Szczegóły zamówienia + Adres do wysyłki.

Output: { received: true }

5. UI Component Architecture
Struktura komponentów React (Next.js).

layout.tsx - Główny wrapper, ładuje fonty (np. Geist lub Inter/Playfair Display).

page.tsx - Główny widok (Single Page).

Components:

Navbar

Logo (Tekstowe).

LanguageSwitcher - Przełącznik PL/EN (Zmienia stan kontekstu aplikacji).

HeroSection

Duże zdjęcie okładki (z next/image).

Tytuł H1.

Subheadline (Hook marketingowy).

GallerySection

Grid 3-5 zdjęć.

Prosty mechanizm powiększania (opcjonalnie: fslightbox-react lub prosty modal).

ProductDetails

Opis fizyczny (twarda oprawa, papier, wymiary).

Cena (zależna od wybranego języka/waluty).

BuyButton

Wywołuje /api/create-checkout-session.

Obsługuje stan ładowania (isLoading).

Footer

Copyright.

Link do kontaktu.

6. Internationalization Strategy (i18n)
Ze względu na małą skalę, nie używamy ciężkich bibliotek.

Struktura: Plik i18n/content.ts zawierający obiekt słownika.

Implementacja: React Context (LangContext) przechowujący aktualny stan ('pl' lub 'en').

Przykład struktury danych (content.ts):

TypeScript
export const content = {
  pl: {
    hero: { title: "Catch Me If You See Me", hook: "Ulica nie czeka. Złap moment." },
    buy: { cta: "Kup Teraz", desc: "Twarda oprawa, 120 stron." },
    currency: "PLN",
    price: 150
  },
  en: {
    hero: { title: "Catch Me If You See Me", hook: "The street never waits. Catch the moment." },
    buy: { cta: "Buy Now", desc: "Hardcover, 120 pages." },
    currency: "EUR", // lub USD
    price: 35
  }
}
7. Implementation Steps
Project Init:

Inicjalizacja Next.js + Tailwind.

Konfiguracja Firebase (utworzenie projektu w konsoli, dodanie SDK).

UI Development:

Stworzenie prostego systemu tłumaczeń (Context).

Implementacja sekcji Hero i Galerii.

Stylowanie "Mobile First".

Stripe Setup:

Utworzenie konta Stripe.

Dodanie produktu w Stripe Dashboard (lub hardcodowanie ceny w API).

Pobranie kluczy API (Public, Secret, Webhook Secret).

Backend Logic:

Implementacja create-checkout-session.

Implementacja webhook (na tym etapie tylko console.log danych).

Testowanie płatności lokalnie używając Stripe CLI (stripe listen).

Integration:

Podpięcie Firestore pod Webhook.

Konfiguracja Nodemailer i wysyłki na jszust@gmail.com.

Deploy:

Deploy do Firebase Hosting (lub Vercel dla łatwiejszej obsługi Next.js API).

Konfiguracja domeny catchmeifyouseeme.com.

Ustawienie zmiennych środowiskowych (ENV) na produkcji.