/* API types */

import { User, UserPlan } from './user';
import { InsurancePlan, Document } from './database';

/**
 * Represents the structure of an API response.
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

/**
 * Represents the structure for retrieving users.
 */
export type GetUsersResponse = ApiResponse<User[]>;

/**
 * Represents the structure for retrieving insurance plans.
 */
export type GetInsurancePlansResponse = ApiResponse<InsurancePlan[]>;

/**
 * Represents the structure for retrieving a user's plans.
 */
export type GetUserPlansResponse = ApiResponse<UserPlan[]>;

/**
 * Represents the structure for retrieving documents.
 */
export type GetDocumentsResponse = ApiResponse<Document[]>;
