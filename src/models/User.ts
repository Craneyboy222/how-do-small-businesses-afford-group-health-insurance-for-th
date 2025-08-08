import prisma from '../lib/database';

export const getAllUsers = async () => {
  return await prisma.user.findMany();
};

export const createUser = async (name: string, email: string, role: string, passwordHash: string) => {
  return await prisma.user.create({
    data: {
      name,
      email,
      role,
      passwordHash,
    },
  });
};