/* User types */

/**
 * Represents a user in the system.
 */
export interface User {
  id: number;
  name: string;
  email: string;
  role: 'employee' | 'admin';
  passwordHash: string;
}

/**
 * Represents a user's plan subscription.
 */
export interface UserPlan {
  userId: number;
  planId: number;
  startDate: Date;
  endDate: Date;
}
