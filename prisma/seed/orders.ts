/* Order seed data */

import { PrismaClient } from '@prisma/client';

const userPlans = [
  { user_id: 1, plan_id: 1, start_date: new Date('2023-01-01'), end_date: new Date('2023-12-31') },
  { user_id: 2, plan_id: 2, start_date: new Date('2023-01-01'), end_date: new Date('2023-12-31') },
];

export default async function seedUserPlans(prisma: PrismaClient) {
  for (const userPlan of userPlans) {
    await prisma.userPlans.create({ data: userPlan });
  }
}