import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { locale, currency } = body;

        // 1. CONFIGURATION
        const PRICING_CONFIG: Record<string, any> = {
            pln: {
                amount: 15900, // 159.00 PLN
                allowed_countries: ['PL'],
                payment_methods: ['card', 'blik'],
            },
            eur: {
                amount: 6500, // 65.00 EUR
                allowed_countries: [
                    'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE',
                    'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PT', 'RO', 'SK',
                    'SI', 'ES', 'SE'
                ],
                payment_methods: ['card'], // BLIK is PLN only
            },
            usd: {
                amount: 8500, // 85.00 USD
                allowed_countries: ['US', 'CA', 'AU', 'GB'],
                payment_methods: ['card'],
            }
        };

        // 2. Select config
        const selectedCurrency = currency ? currency.toLowerCase() : 'eur';
        const config = PRICING_CONFIG[selectedCurrency] || PRICING_CONFIG['eur'];

        const origin = request.headers.get('origin') || 'http://localhost:3000';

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
            automatic_tax: {
                enabled: true,
            },
            success_url: `${origin}/?success=true`,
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
