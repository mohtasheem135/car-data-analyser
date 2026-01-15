import { Pool } from 'pg';

// This prevents multiple mini-connections during dev hot-reloads
const globalForPg = global as unknown as { pool: Pool };

export const pool = globalForPg.pool || new Pool({
  user: 'postgres',
  host: 'localhost', // Ensure this is 'localhost' if running locally
  database: 'car-harvester',
  password: 'postgres123',
  port: 5432,
});

if (process.env.NODE_ENV !== 'production') globalForPg.pool = pool;