import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { db } from '@/db';
import { services, users, transactions } from '@/db/schema';
import { eq, desc } from 'drizzle-orm';
import { z } from 'zod';

const createServiceSchema = z.object({
  deviceModel: z.string().min(1),
  serviceType: z.string().min(1),
  imei: z.string().optional(),
  notes: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validation = createServiceSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: validation.error.issues },
        { status: 400 }
      );
    }

    const { deviceModel, serviceType, imei, notes } = validation.data;

    // Get user's current credits
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.id, session.userId))
      .limit(1);

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const creditsRequired = 1; // Each service costs 1 credit

    if (user.credits < creditsRequired) {
      return NextResponse.json(
        { error: 'Insufficient credits' },
        { status: 400 }
      );
    }

    // Create service
    const [newService] = await db
      .insert(services)
      .values({
        userId: session.userId,
        deviceModel,
        serviceType,
        imei,
        notes,
        creditsUsed: creditsRequired,
        status: 'processing',
      })
      .returning();

    // Deduct credits
    await db
      .update(users)
      .set({ credits: user.credits - creditsRequired })
      .where(eq(users.id, session.userId));

    // Record transaction
    await db.insert(transactions).values({
      userId: session.userId,
      type: 'usage',
      amount: -creditsRequired,
      description: `${serviceType} for ${deviceModel}`,
    });

    return NextResponse.json({
      success: true,
      service: newService,
    });
  } catch (error) {
    console.error('Service creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create service' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userServices = await db
      .select()
      .from(services)
      .where(eq(services.userId, session.userId))
      .orderBy(desc(services.createdAt));

    return NextResponse.json({ services: userServices });
  } catch (error) {
    console.error('Services fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch services' },
      { status: 500 }
    );
  }
}
