/* Connection pool configuration */
export const CONNECTION_POOL_CONFIG = {
  max: 20, // Maximum number of connections
  min: 4, // Minimum number of connections
  idleTimeoutMillis: 30000, // Time before idle connections are closed
  connectionTimeoutMillis: 2000, // Time to wait for a connection before throwing error
  ssl: {
    rejectUnauthorized: true, // Ensure SSL certificate is valid
    ca: process.env.DB_CA_CERT // Path to CA cert
  }
};