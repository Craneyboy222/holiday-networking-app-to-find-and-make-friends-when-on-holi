/* Connection pool configuration */
export const DB_CONNECTION_POOL = {
  max: 20, // Maximum number of connections
  min: 5,  // Minimum number of connections
  idleTimeoutMillis: 30000, // Time before an idle connection is closed
  connectionTimeoutMillis: 2000, // Time to wait for a new connection
  ssl: {
    rejectUnauthorized: true, // Ensure SSL is used and authorized
    ca: process.env.DB_CA_CERT // Path to CA certificate
  }
};