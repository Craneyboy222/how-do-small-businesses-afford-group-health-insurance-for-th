export const createTestUser = async (email: string, password: string, role: string) => {
  const hashedPassword = await hashPassword(password);
  return await Users.create({ email, password_hash: hashedPassword, role });
};

const hashPassword = async (password: string) => {
  // Simulate password hashing
  return 'hashed' + password;
};