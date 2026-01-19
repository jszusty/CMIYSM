import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { locale, currency } = body;

        const priceAmount = currency === 'pln' ? 15000 : 3500; // 150.00 PLN or 35.00 EUR
        const currencyCode = currency || 'pln';

        const origin = request.headers.get('origin') || 'http://localhost:3000';

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card', 'blik', 'p24'],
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
            success_url: `${origin}/?success=true`,
            cancel_url: `${origin}/?canceled=true`,
            locale: locale === 'pl' ? 'pl' : 'en',
            billing_address_collection: 'required',
            shipping_address_collection: {
                allowed_countries: ['PL', 'DE', 'GB', 'US'], // Add more as needed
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
