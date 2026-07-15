import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import { db } from '@/db';
import { users, services, serverStatus } from '@/db/schema';
import { eq, desc } from 'drizzle-orm';
import DashboardClient from './DashboardClient';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect('/login');
  }

  // Fetch user data
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.id, session.userId))
    .limit(1);

  if (!user) {
    redirect('/login');
  }

  // Fetch user services
  const userServices = await db
    .select()
    .from(services)
    .where(eq(services.userId, session.userId))
    .orderBy(desc(services.createdAt))
    .limit(10);

  // Fetch server status
  const servers = await db.select().from(serverStatus);

  return (
    <DashboardClient
      user={{
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        credits: user.credits,
        role: user.role,
      }}
      initialServices={userServices}
      servers={servers}
    />
  );
}
