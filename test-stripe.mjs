import Stripe from 'stripe';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const session = await stripe.checkout.sessions.create({
  payment_method_types: ['card'],
  line_items: [{
    price_data: { currency: 'pln', product_data: { name: 'test' }, unit_amount: 15900 },
    quantity: 1,
  }],
  mode: 'payment',
  shipping_address_collection: { allowed_countries: ['PL'] },
  success_url: 'http://localhost',
});
console.log(session.url);
