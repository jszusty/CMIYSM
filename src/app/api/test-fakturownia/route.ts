import { NextResponse } from 'next/server';
import { createInvoice } from '@/lib/fakturownia';
import Stripe from 'stripe';

export async function GET() {
    // Mock Stripe Session for testing
    const mockSession = {
        id: 'test_session_' + Date.now(),
        amount_total: 15900,
        currency: 'pln',
        payment_status: 'paid',
        customer_details: {
            name: 'Test Customer',
            email: 'jszust@gmail.com', // Using user's email for test
            tax_ids: [{ value: 'PL5261040828' }] // Mock NIP
        },
        metadata: {
            language: 'pl'
        }
    } as unknown as Stripe.Checkout.Session;

    try {
        const result = await createInvoice(mockSession);
        return NextResponse.json({
            success: !!result,
            invoice: result,
            message: result ? 'Invoice created successfully' : 'Failed to create invoice. Check logs.'
        });
    } catch (error: any) {
        return NextResponse.json({
            success: false,
            error: error.message
        }, { status: 500 });
    }
}
