/* Basic seed data */

import { PrismaClient } from '@prisma/client';
import seedUsers from './seed/users';
import seedInsurancePlans from './seed/plans';

const prisma = new PrismaClient();

async function main() {
  await seedUsers(prisma);
  await seedInsurancePlans(prisma);
}

main().catch(e => console.error(e)).finally(() => prisma.$disconnect());