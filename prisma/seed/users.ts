/* User seed data */

import { PrismaClient } from '@prisma/client';

const users = [
  { name: 'Alice Johnson', email: 'alice@example.com', role: 'employee', password_hash: 'hashedpassword1' },
  { name: 'Bob Smith', email: 'bob@example.com', role: 'admin', password_hash: 'hashedpassword2' },
];

export default async function seedUsers(prisma: PrismaClient) {
  for (const user of users) {
    await prisma.users.create({ data: user });
  }
}