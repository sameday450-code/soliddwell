import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create Super Admin
  const adminPassword = await bcrypt.hash('Admin@2024!', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@soliddwell.com' },
    update: {},
    create: {
      email: 'admin@soliddwell.com',
      passwordHash: adminPassword,
      role: 'SUPER_ADMIN',
      isActive: true,
      isEmailVerified: true,
      profile: {
        create: {
          firstName: 'Super',
          lastName: 'Admin',
        },
      },
    },
  });
  console.log(`Admin user created: ${admin.email}`);

  // Create Subscription Plans
  const plans = [
    {
      name: 'Free Trial',
      type: 'FREE_TRIAL' as const,
      price: 0,
      currency: 'USD',
      durationDays: 14,
      maxProperties: 3,
      features: ['Up to 3 property listings', 'Basic analytics', 'Email support'],
    },
    {
      name: 'Starter',
      type: 'MONTHLY' as const,
      price: 29.99,
      currency: 'USD',
      durationDays: 30,
      maxProperties: 10,
      features: ['Up to 10 property listings', 'Advanced analytics', 'Priority support', 'Featured listings'],
    },
    {
      name: 'Professional',
      type: 'MONTHLY' as const,
      price: 79.99,
      currency: 'USD',
      durationDays: 30,
      maxProperties: 50,
      features: ['Up to 50 property listings', 'Full analytics', 'Priority support', 'Featured listings', 'API access'],
    },
    {
      name: 'Enterprise',
      type: 'ENTERPRISE' as const,
      price: 199.99,
      currency: 'USD',
      durationDays: 365,
      maxProperties: 999,
      features: ['Unlimited property listings', 'Full analytics', 'Dedicated support', 'Custom branding', 'API access', 'White-label'],
    },
  ];

  for (const plan of plans) {
    await prisma.subscriptionPlan.upsert({
      where: { name: plan.name },
      update: plan,
      create: plan,
    });
  }
  console.log('Subscription plans created');

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
