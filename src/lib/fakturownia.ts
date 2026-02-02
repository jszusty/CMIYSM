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
    seller_street?: string | null;
    seller_post_code?: string | null;
    seller_city?: string | null;
    seller_country?: string | null;
    buyer_name: string | null;
    buyer_email: string | null;
    buyer_tax_no: string | null;
    buyer_street?: string | null;
    buyer_post_code?: string | null;
    buyer_city?: string | null;
    buyer_country?: string | null;
    positions: FakturowniaPosition[];
    status: string;
    currency: string;
}

export async function createInvoice(session: Stripe.Checkout.Session) {
    const domain = process.env.FAKTUROWNIA_DOMAIN || 'fiksit.fakturownia.pl';
    const token = process.env.FAKTUROWNIA_API_TOKEN;

    if (!token) {
        console.error('Missing FAKTUROWNIA_API_TOKEN');
        return;
    }

    const today = new Date().toISOString().split('T')[0];
    const grossAmount = (session.amount_total || 0) / 100;

    const positions: FakturowniaPosition[] = [{
        name: "Catch Me If You See Me - Album Fotograficzny",
        tax: 23, // 23% VAT as per user request (no ISBN)
        total_price_gross: grossAmount,
        quantity: 1
    }];

    let buyerTaxNo = null;
    if (session.customer_details?.tax_ids && session.customer_details.tax_ids.length > 0) {
        const taxIdObj = session.customer_details.tax_ids[0];
        if (taxIdObj) {
            buyerTaxNo = taxIdObj.value;
        }
    }

    const address = session.customer_details?.address;

    const invoiceData: FakturowniaInvoice = {
        kind: 'vat',
        number: null,
        sell_date: today,
        issue_date: today,
        payment_to: today,
        seller_name: process.env.FAKTUROWNIA_SELLER_NAME || "Fiksit Jacek Szust",
        seller_tax_no: process.env.FAKTUROWNIA_SELLER_TAX_NO || "8992307383",
        seller_street: "ul. Jagodowa 4",
        seller_post_code: "53-007",
        seller_city: "Wrocław",
        seller_country: "PL",
        buyer_name: session.customer_details?.name || session.customer_details?.email || 'Klient',
        buyer_email: session.customer_details?.email || null,
        buyer_tax_no: buyerTaxNo,
        buyer_street: address?.line1,
        buyer_post_code: address?.postal_code,
        buyer_city: address?.city,
        buyer_country: address?.country,
        positions: positions,
        status: 'paid',
        currency: (session.currency || 'pln').toUpperCase(),
    };

    console.log('Attempting to create Fakturownia invoice for session:', session.id);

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
            const errorData = await response.json().catch(() => null);
            console.error('Fakturownia API Error:', {
                status: response.status,
                statusText: response.statusText,
                errors: errorData
            });
            return null;
        }

        const data = await response.json();
        console.log('Fakturownia Invoice Created Successfully:', data.id);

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
                    const emailError = await emailResponse.text();
                    console.error('Failed to send invoice email:', emailError);
                }
            } catch (emailErr) {
                console.error('Error sending invoice email:', emailErr);
            }
        }

        return data;
    } catch (error) {
        console.error('Unexpected error in Fakturownia integration:', error);
        return null;
    }
}

