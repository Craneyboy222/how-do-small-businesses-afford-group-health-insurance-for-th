/* TypeScript types */
export type UserRole = 'employee' | 'admin';
export type PlanType = 'PPO' | 'HDHP';
export type DocumentType = 'quote' | 'policy' | 'billing';
export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  passwordHash: string;
}
export interface InsurancePlan {
  id: number;
  name: string;
  type: PlanType;
  monthlyCost: number;
  coverageDetails: string;
}
export interface UserPlan {
  userId: number;
  planId: number;
  startDate: Date;
  endDate: Date;
}
export interface Document {
  id: number;
  userId: number;
  documentType: DocumentType;
  filePath: string;
}