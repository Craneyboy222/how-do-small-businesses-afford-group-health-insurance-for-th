import { User, InsurancePlan, UserPlan, Document } from './models';

export interface UserRepository {
  findById(id: number): Promise<User | null>;
  findAll(): Promise<User[]>;
  create(user: Omit<User, 'id'>): Promise<User>;
}

export interface InsurancePlanRepository {
  findById(id: number): Promise<InsurancePlan | null>;
  findAll(): Promise<InsurancePlan[]>;
  create(plan: Omit<InsurancePlan, 'id'>): Promise<InsurancePlan>;
}

export interface UserPlanRepository {
  findByUserId(userId: number): Promise<UserPlan[]>;
  create(userPlan: UserPlan): Promise<void>;
}

export interface DocumentRepository {
  findByUserId(userId: number): Promise<Document[]>;
  create(document: Omit<Document, 'id'>): Promise<Document>;
}