export const userMocks = [
  {
    id: 1,
    name: 'Test User',
    email: 'testuser@example.com',
    role: 'employee',
    password_hash: 'hashed_password'
  },
  {
    id: 2,
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'admin',
    password_hash: 'hashed_password'
  }
];

export const planMocks = [
  {
    id: 1,
    name: 'Basic PPO',
    type: 'PPO',
    monthly_cost: 500.00,
    coverage_details: 'Basic coverage details'
  },
  {
    id: 2,
    name: 'Advanced HDHP',
    type: 'HDHP',
    monthly_cost: 300.00,
    coverage_details: 'Advanced coverage details'
  }
];