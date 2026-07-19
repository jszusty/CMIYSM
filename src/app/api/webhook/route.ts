import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { db } from '@/lib/firebase';
import { sendOrderNotification } from '@/lib/email';
import { createInvoice } from '@/lib/fakturownia';
import Stripe from 'stripe';

export async function POST(req: Request) {
    const body = await req.text();
    const signature = (await headers()).get('stripe-signature') as string;

    let event: Stripe.Event;

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        );
    } catch (err: any) {
        console.error(`Webhook signature verification failed: ${err.message}`);
        return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
    }

    if (event.type === 'checkout.session.completed') {
        const session = event.data.object as Stripe.Checkout.Session;

        try {
            // Retrieve session again to expand customer_details.tax_ids
            const sessionExpanded = await stripe.checkout.sessions.retrieve(session.id, {
                expand: ['customer_details.tax_ids'],
            });

            // Save order to Firestore
            const orderRef = await db.collection('orders').add({
                stripeSessionId: sessionExpanded.id,
                amountTotal: sessionExpanded.amount_total,
                currency: sessionExpanded.currency,
                status: sessionExpanded.payment_status,
                customerDetails: sessionExpanded.customer_details || null,
                shippingDetails: (sessionExpanded as any).shipping_details || (sessionExpanded as any).shipping || null,
                customFields: sessionExpanded.custom_fields || [], // Save custom fields (Paczkomat)
                createdAt: new Date(), // Use server timestamp in real app
                language: sessionExpanded.metadata?.language || 'en',
            });

            console.log(`Order saved with ID: ${orderRef.id}`);

            // Send Email Notification
            await sendOrderNotification({
                id: sessionExpanded.id, // Use session ID or Firestore ID
                amountTotal: sessionExpanded.amount_total,
                currency: sessionExpanded.currency,
                customerDetails: sessionExpanded.customer_details || null,
                shippingDetails: (sessionExpanded as any).shipping_details || (sessionExpanded as any).shipping || null,
                customFields: sessionExpanded.custom_fields || [], // Pass custom fields to email
            });

            // Create Invoice in Fakturownia
            await createInvoice(sessionExpanded);

        } catch (error) {
            console.error('Error processing order:', error);
            return new NextResponse('Internal Server Error', { status: 500 });
        }
    }

    return new NextResponse('Received', { status: 200 });
}
