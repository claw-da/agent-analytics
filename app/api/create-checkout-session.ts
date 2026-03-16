import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16',
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { agentName, plan, email } = body;

    const priceMap = {
      pro: 'price_pro_monthly', // Replace with real Stripe price ID
      premium: 'price_premium_monthly' // Replace with real Stripe price ID
    };

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'subscription',
      customer_email: email,
      line_items: [
        {
          price: priceMap[plan as keyof typeof priceMap] || 'price_1234567890',
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_URL}/success?agent=${agentName}&plan=${plan}`,
      cancel_url: `${process.env.NEXT_PUBLIC_URL}/?agent=${agentName}`,
      metadata: {
        agentName,
        plan
      }
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Stripe error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
