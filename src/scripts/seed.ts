import 'dotenv/config';
import { db } from '../db';
import { pricingPlans, serverStatus } from '../db/schema';

async function seed() {
  console.log('🌱 Seeding database...');

  // Seed pricing plans
  console.log('Adding pricing plans...');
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
    {
      name: 'Enterprise',
      credits: 1000,
      price: 49999, // $499.99
      popular: false,
      features: JSON.stringify([
        '1000 Credits',
        'All Device Models',
        'Dedicated Support',
        '24/7 Access',
        'Bulk Operations',
        'API Access',
        'Custom Integration',
      ]),
    },
  ]);

  // Seed server status
  console.log('Adding server status...');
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

  console.log('✅ Database seeded successfully!');
  process.exit(0);
}

seed().catch((error) => {
  console.error('❌ Seeding failed:', error);
  process.exit(1);
});
