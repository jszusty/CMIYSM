import Stripe from 'stripe';

interface FakturowniaPosition {
    name: string;
    tax: number;
    total_price_gross: number;
    quantity: number;
}

interface FakturowniaInvoice {
    kind: string;
    number: null;
    sell_date: string;
    issue_date: string;
    payment_to: string;
    seller_name: string;
    seller_tax_no: string;
    buyer_name: string | null;
    buyer_email: string | null;
    buyer_tax_no: string | null;
    positions: FakturowniaPosition[];
    status: string;
}

export async function createInvoice(session: Stripe.Checkout.Session) {
    const domain = process.env.FAKTUROWNIA_DOMAIN || 'fiksit.fakturownia.pl'; // Default fallback or use env
    const token = process.env.FAKTUROWNIA_API_TOKEN;

    if (!token) {
        console.error('Missing FAKTUROWNIA_API_TOKEN');
        return;
    }

    const today = new Date().toISOString().split('T')[0];

    // Map Stripe positions to Fakturownia positions
    // For simplicity in this project, we might just take the total amount if line items aren't expanded
    // But ideally we should use session.line_items if available, or just create one main item

    // Simplification: One generic item for the album
    const grossAmount = (session.amount_total || 0) / 100;

    const positions: FakturowniaPosition[] = [{
        name: "Catch Me If You See Me - Album Fotograficzny",
        tax: 23, // Assuming 23% VAT for PL or potentially different for others, strictly mapping user request example
        total_price_gross: grossAmount,
        quantity: 1
    }];

    // Try to extract Tax ID from customer details
    let buyerTaxNo = null;
    if (session.customer_details?.tax_ids && session.customer_details.tax_ids.length > 0) {
        // Stripe returns an object, usually we check value
        // Warning: session.customer_details.tax_ids is typically a list of TaxId objects if expanded, 
        // but in webhook payload it might need check. 
        // For checkout.session.completed, tax_ids are often not fully expanded unless requested. 
        // We will assume if it's there, we take the first one or value.
        // Actually, Stripe Webhook 'checkout.session.completed' usually has customer_details populated.
        // Let's safe check.
        // If tax_ids property exists on customer_details
        const taxIdObj = session.customer_details.tax_ids[0];
        if (taxIdObj) {
            buyerTaxNo = taxIdObj.value;
        }
    }

    // In user request example: 
    // "seller_name": "Seller SA", "seller_tax_no": "6272616681"
    // We should probably keep these configurable or hardcoded if this is a single seller
    // Using environment variables or hardcoded values is fine. I will use hardcoded for now based on user request but maybe comment.
    // Actually the user request had specific numbers. I will put placeholders or use envs?
    // User request:
    // "seller_name": "Seller SA",
    // "seller_tax_no": "6272616681",

    const invoiceData: FakturowniaInvoice = {
        kind: 'vat',
        number: null,
        sell_date: today,
        issue_date: today,
        payment_to: today, // Paid immediately
        seller_name: process.env.FAKTUROWNIA_SELLER_NAME || "Jacek Szust", // Fallback
        seller_tax_no: process.env.FAKTUROWNIA_SELLER_TAX_NO || "",
        buyer_name: session.customer_details?.name || 'Klient',
        buyer_email: session.customer_details?.email || null,
        buyer_tax_no: buyerTaxNo,
        positions: positions,
        status: 'paid' // Mark as paid since it comes from Stripe
    };

    try {
        const response = await fetch(`https://${domain}/invoices.json`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                api_token: token,
                invoice: invoiceData
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Fakturownia Error:', response.status, errorText);
            throw new Error(`Fakturownia API Error: ${response.status}`);
        }

        const data = await response.json();
        console.log('Fakturownia Invoice Created:', data.id);

        // Send Invoice via Email
        if (invoiceData.buyer_email && data.id) {
            try {
                const emailResponse = await fetch(`https://${domain}/invoices/${data.id}/send_by_email.json`, {
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        api_token: token,
                    })
                });

                if (emailResponse.ok) {
                    console.log(`Invoice ${data.id} sent to ${invoiceData.buyer_email}`);
                } else {
                    console.error('Failed to send invoice email:', await emailResponse.text());
                }
            } catch (emailErr) {
                console.error('Error sending invoice email:', emailErr);
            }
        }

        return data;
    } catch (error) {
        console.error('Error creating invoice in Fakturownia:', error);
        // Don't throw to avoid crashing the webhook response, just log it
    }
}
