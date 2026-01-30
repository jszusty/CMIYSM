'use client';

import { useState, useEffect } from 'react';

export default function CookieBanner() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        // Sprawdzamy czy użytkownik już to zamknął
        const consent = localStorage.getItem('cookie-consent');
        if (!consent) {
            setShow(true);
        }
    }, []);

    const accept = () => {
        localStorage.setItem('cookie-consent', 'true');
        setShow(false);
    };

    if (!show) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 text-sm z-50 flex justify-between items-center shadow-lg md:flex-row flex-col gap-4">
            <p className="max-w-4xl text-center md:text-left">
                Ta strona używa niezbędnych plików cookies (Stripe) wyłącznie w celu bezpiecznego przetwarzania płatności.
                Nie śledzimy Cię reklamami.
            </p>
            <button
                onClick={accept}
                className="bg-white text-black px-6 py-2 rounded font-bold hover:bg-gray-200 transition whitespace-nowrap"
            >
                OK, rozumiem
            </button>
        </div>
    );
}
