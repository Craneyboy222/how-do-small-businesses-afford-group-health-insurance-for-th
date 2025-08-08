export type User = {
  id: number;
  name: string;
  email: string;
  role: 'employee' | 'admin';
  password_hash: string;
};

export type InsurancePlan = {
  id: number;
  name: string;
  type: 'PPO' | 'HDHP';
  monthly_cost: number;
  coverage_details: string;
};

export type UserPlan = {
  user_id: number;
  plan_id: number;
  start_date: Date;
  end_date: Date | null;
};

export type Document = {
  id: number;
  user_id: number;
  document_type: 'quote' | 'policy' | 'billing';
  file_path: string;
};