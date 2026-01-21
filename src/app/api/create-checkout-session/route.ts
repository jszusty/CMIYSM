import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { locale, currency } = body;

        const priceAmount = currency === 'pln' ? 15900 : 6500; // 159.00 PLN or 65.00 EUR
        const currencyCode = currency || 'pln';

        const origin = request.headers.get('origin') || 'http://localhost:3000';

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card', 'blik'],
            line_items: [
                {
                    price_data: {
                        currency: currencyCode,
                        product_data: {
                            name: 'Catch Me If You See Me - Album',
                            description: 'Limited Edition Photography Album',
                            images: [`${origin}/images/album-cover.jpg`], // Placeholder URL
                        },
                        unit_amount: priceAmount,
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
                allowed_countries: [
                    'PL', 'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE',
                    'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PT', 'RO', 'SK',
                    'SI', 'ES', 'SE', 'GB', 'US'
                ], // Add more as needed
            },
            metadata: {
                language: locale,
            },
        });

        return NextResponse.json({ url: session.url, sessionId: session.id });
    } catch (err: any) {
        console.error(err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
