export const migrations = [
  `CREATE TABLE IF NOT EXISTS Users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    role ENUM('employee', 'admin') NOT NULL,
    password_hash VARCHAR(255) NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS InsurancePlans (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type ENUM('PPO', 'HDHP') NOT NULL,
    monthly_cost DECIMAL(10, 2) NOT NULL,
    coverage_details TEXT NOT NULL
  );`,
  `CREATE TABLE IF NOT EXISTS UserPlans (
    user_id INT REFERENCES Users(id),
    plan_id INT REFERENCES InsurancePlans(id),
    start_date DATE NOT NULL,
    end_date DATE,
    PRIMARY KEY (user_id, plan_id)
  );`,
  `CREATE TABLE IF NOT EXISTS Documents (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES Users(id),
    document_type ENUM('quote', 'policy', 'billing') NOT NULL,
    file_path VARCHAR(255) NOT NULL
  );`
];
