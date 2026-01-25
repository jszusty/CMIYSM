'use client';

import { useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { sendGAEvent } from '@next/third-parties/google';

export const PurchaseTracker = () => {
    const searchParams = useSearchParams();
    const success = searchParams.get('success');
    const sessionId = searchParams.get('session_id');
    const firedRef = useRef(false);

    useEffect(() => {
        if (success === 'true' && sessionId && !firedRef.current) {
            firedRef.current = true; // Prevent double firing

            const fetchSession = async () => {
                try {
                    const res = await fetch(`/api/checkout-session?sessionId=${sessionId}`);
                    if (!res.ok) return;

                    const data = await res.json();

                    if (data.status === 'paid') {
                        // Extract coupon if present
                        const coupon = data.total_details?.breakdown?.discounts?.[0]?.discount?.coupon?.name || undefined;

                        sendGAEvent('purchase', {
                            transaction_id: sessionId,
                            value: (data.amount_total || 0) / 100, // Convert cents to main currency unit
                            currency: (data.currency || 'EUR').toUpperCase(),
                            coupon: coupon,
                            items: [
                                {
                                    item_id: 'cmiysm-book-001',
                                    item_name: 'Catch Me If You See Me - Album',
                                    price: (data.amount_total || 0) / 100,
                                    quantity: 1
                                }
                            ]
                        });

                        // Optional: Clear URL params to prevent re-tracking on refresh? 
                        // For now we rely on the ref, but distinct trackable could be safer.
                    }
                } catch (error) {
                    console.error('Failed to track purchase:', error);
                }
            };

            fetchSession();
        }
    }, [success, sessionId]);

    return null;
};
