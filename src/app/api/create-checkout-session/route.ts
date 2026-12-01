import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import Stripe from 'stripe';
import { SALES_ENABLED } from '@/lib/sales';

export async function POST(request: Request) {
    if (!SALES_ENABLED) {
        return NextResponse.json({ error: 'Album sales are currently suspended.' }, { status: 403 });
    }

    try {
        const body = await request.json();
        const { locale, currency } = body;

        // 1. CONFIGURATION
        const PRICING_CONFIG: Record<string, any> = {
            pln: {
                amount: 22900, // 229.00 PLN
                allowed_countries: ['PL'],
                payment_methods: ['card', 'blik'],
            },
            eur: {
                amount: 8900, // 89.00 EUR
                allowed_countries: [
                    'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE',
                    'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PT', 'RO', 'SK',
                    'SI', 'ES', 'SE'
                ],
                payment_methods: ['card'], // BLIK is PLN only
            },
            usd: {
                amount: 11900, // 119.00 USD
                allowed_countries: ['US', 'CA', 'AU', 'GB'],
                payment_methods: ['card'],
            }
        };

        // 2. Select config
        const selectedCurrency = currency ? currency.toLowerCase() : 'eur';
        const config = PRICING_CONFIG[selectedCurrency] || PRICING_CONFIG['eur'];

        const origin = request.headers.get('origin') || 'http://localhost:3000';

        // 3. Define Custom Fields (e.g. InPost Paczkomat)
        const customFields: Stripe.Checkout.SessionCreateParams.CustomField[] = [];

        if (selectedCurrency === 'pln') {
            customFields.push({
                key: 'paczkomat_code',
                label: {
                    type: 'custom',
                    custom: 'Numer Paczkomatu (np. WAW20N)',
                },
                type: 'text',
                optional: true,
            });
        }

        const session = await stripe.checkout.sessions.create({
            payment_method_types: config.payment_methods,
            line_items: [
                {
                    price_data: {
                        currency: selectedCurrency,
                        product_data: {
                            name: 'Catch Me If You See Me - Album',
                            description: 'Limited Edition Photography Album',
                            images: [`${origin}/images/album-cover.jpg`],
                        },
                        unit_amount: config.amount,
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',

            custom_fields: customFields,
            phone_number_collection: {
                enabled: true,
            },

            automatic_tax: {
                enabled: true,
            },
            tax_id_collection: {
                enabled: true,
            },
            // invoice_creation: {
            //     enabled: true,
            //     invoice_data: {
            //         footer: selectedCurrency === 'pln'
            //             ? "Dziękuję! Jeśli wybrano Paczkomat, a nie podano go w zamówieniu, proszę o info mailowo."
            //             : "Thank you for your purchase! We will ship your album soon.",
            //     }
            // },
            allow_promotion_codes: true,
            success_url: `${origin}/?success=true&session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/?canceled=true`,
            locale: locale === 'pl' ? 'pl' : 'en',
            billing_address_collection: 'required',
            shipping_address_collection: {
                allowed_countries: config.allowed_countries,
            },
            metadata: {
                language: locale,
                selected_currency: selectedCurrency
            },
        });

        return NextResponse.json({ url: session.url, sessionId: session.id });
    } catch (err: any) {
        console.error(err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
