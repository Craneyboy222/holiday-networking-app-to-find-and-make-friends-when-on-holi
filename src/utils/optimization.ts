import { Pool } from 'pg';

const pool = new Pool({
  max: 20, // Maximum number of connections
  idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
  connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection could not be established
});

export const queryDatabase = async (query: string, params: any[]) => {
  const start = Date.now();
  const result = await pool.query(query, params);
  const duration = Date.now() - start;
  console.log('executed query', { query, duration, rows: result.rowCount });
  return result;
};

// Example index creation for optimization
export const createIndexes = async () => {
  await queryDatabase('CREATE INDEX IF NOT EXISTS idx_users_email ON Users(email);', []);
  await queryDatabase('CREATE INDEX IF NOT EXISTS idx_locations_user_id ON Locations(user_id);', []);
};