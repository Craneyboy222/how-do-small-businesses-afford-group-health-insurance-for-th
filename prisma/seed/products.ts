/* Product seed data */

import { PrismaClient } from '@prisma/client';

const plans = [
  { name: 'Basic Health Plan', type: 'PPO', monthly_cost: 200.00, coverage_details: 'Basic coverage details' },
  { name: 'Premium Health Plan', type: 'HDHP', monthly_cost: 400.00, coverage_details: 'Premium coverage details' },
];

export default async function seedInsurancePlans(prisma: PrismaClient) {
  for (const plan of plans) {
    await prisma.insurancePlans.create({ data: plan });
  }
}