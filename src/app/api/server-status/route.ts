import { NextResponse } from 'next/server';
import { db } from '@/db';
import { serverStatus } from '@/db/schema';

export async function GET() {
  try {
    const statuses = await db.select().from(serverStatus);

    // If no server status exists, create default ones
    if (statuses.length === 0) {
      await db.insert(serverStatus).values([
        {
          serverName: 'Primary Server',
          status: 'online',
          uptime: 99,
        },
        {
          serverName: 'Backup Server',
          status: 'online',
          uptime: 98,
        },
        {
          serverName: 'API Server',
          status: 'online',
          uptime: 100,
        },
      ]);

      const newStatuses = await db.select().from(serverStatus);
      return NextResponse.json({ servers: newStatuses });
    }

    return NextResponse.json({ servers: statuses });
  } catch (error) {
    console.error('Server status error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch server status' },
      { status: 500 }
    );
  }
}
