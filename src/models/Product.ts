import prisma from '../lib/database';

export const getAllInsurancePlans = async () => {
  return await prisma.insurancePlan.findMany();
};

export const addInsurancePlan = async (name: string, type: string, monthlyCost: number, coverageDetails: string) => {
  return await prisma.insurancePlan.create({
    data: {
      name,
      type,
      monthlyCost,
      coverageDetails,
    },
  });
};