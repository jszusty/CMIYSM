'use client';

import React, { useState } from 'react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { useLang } from '@/context/LangContext';

export const ProductDetails = () => {
    const { t, lang } = useLang();
    const [loading, setLoading] = useState(false);

    const handleBuy = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/create-checkout-session', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    locale: lang,
                    currency: lang === 'pl' ? 'pln' : 'eur' // simplified logic
                }),
            });

            const data = await response.json();

            if (data.url) {
                window.location.href = data.url;
            } else {
                console.error('No checkout URL returned', data);
                alert('Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error('Error creating checkout session:', error);
            alert('Error connecting to payment server.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="buy" className="py-24 bg-white">
            <Container>
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    {/* Minimalist List of specs */}
                    <div className="space-y-6 md:order-1">
                        <h3 className="text-2xl font-serif mb-6">{t.buy.title}</h3>
                        <ul className="space-y-4 text-gray-600 font-light text-lg">
                            <li className="flex justify-between border-b pb-2 border-gray-100">
                                <span>{t.buy.hardcover}</span>
                            </li>
                            <li className="flex justify-between border-b pb-2 border-gray-100">
                                <span>{t.buy.pages}</span>
                            </li>
                            <li className="flex justify-between border-b pb-2 border-gray-100">
                                <span>{t.buy.paper}</span>
                            </li>
                            <li className="flex justify-between border-b pb-2 border-gray-100">
                                <span>{t.buy.shipping_desc}</span>
                            </li>
                        </ul>
                    </div>

                    {/* Price and Action */}
                    <div className="md:order-2 flex flex-col items-center justify-center p-8 bg-gray-50 text-center space-y-6">
                        <div className="space-y-2">
                            <span className="text-sm uppercase tracking-widest text-gray-400">Total</span>
                            <div className="text-5xl font-serif font-bold text-black">{t.buy.price}</div>
                        </div>

                        <Button onClick={handleBuy} disabled={loading} fullWidth>
                            {loading ? 'Processing...' : t.buy.cta}
                        </Button>

                        <div className="flex gap-2 justify-center text-xs text-gray-400">
                            <span>Secure payment via Stripe</span>
                        </div>
                    </div>

                </div>
            </Container>
        </section>
    );
};
