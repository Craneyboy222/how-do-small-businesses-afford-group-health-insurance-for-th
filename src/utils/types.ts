interface User {
  id: number;
  name: string;
  email: string;
  role: 'employee' | 'admin';
}

interface InsurancePlan {
  id: number;
  name: string;
  type: 'PPO' | 'HDHP';
  monthly_cost: number;
  coverage_details: string;
}

export type { User, InsurancePlan };