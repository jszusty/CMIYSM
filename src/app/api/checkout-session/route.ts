import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
        return NextResponse.json({ error: 'Missing sessionId' }, { status: 400 });
    }

    try {
        const session = await stripe.checkout.sessions.retrieve(sessionId, {
            expand: ['line_items', 'total_details.breakdown'],
        });

        return NextResponse.json({
            status: session.payment_status,
            customer_email: session.customer_details?.email,
            amount_total: session.amount_total,
            currency: session.currency,
            total_details: session.total_details,
        });
    } catch (err: any) {
        console.error('Error retrieving session:', err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
