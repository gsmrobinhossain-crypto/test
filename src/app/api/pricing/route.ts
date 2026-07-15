import { NextResponse } from 'next/server';
import { db } from '@/db';
import { pricingPlans } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function GET() {
  try {
    const plans = await db
      .select()
      .from(pricingPlans)
      .where(eq(pricingPlans.isActive, true));

    // If no plans exist, create default ones
    if (plans.length === 0) {
      await db.insert(pricingPlans).values([
        {
          name: 'Starter',
          credits: 10,
          price: 999, // $9.99
          popular: false,
          features: JSON.stringify([
            '10 Credits',
            'All Device Models',
            'Email Support',
            '24/7 Access',
          ]),
        },
        {
          name: 'Professional',
          credits: 50,
          price: 3999, // $39.99
          popular: true,
          features: JSON.stringify([
            '50 Credits',
            'All Device Models',
            'Priority Support',
            '24/7 Access',
            'Bulk Operations',
          ]),
        },
        {
          name: 'Business',
          credits: 200,
          price: 12999, // $129.99
          popular: false,
          features: JSON.stringify([
            '200 Credits',
            'All Device Models',
            'Premium Support',
            '24/7 Access',
            'Bulk Operations',
            'API Access',
          ]),
        },
      ]);

      const newPlans = await db
        .select()
        .from(pricingPlans)
        .where(eq(pricingPlans.isActive, true));
      
      return NextResponse.json({ plans: newPlans });
    }

    return NextResponse.json({ plans });
  } catch (error) {
    console.error('Pricing fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch pricing plans' },
      { status: 500 }
    );
  }
}
