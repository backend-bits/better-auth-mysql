import mysql from 'mysql2/promise';
import type { Todo } from "./types";

if (!process.env.MYSQL_HOST || !process.env.MYSQL_USER || !process.env.MYSQL_PASSWORD || !process.env.MYSQL_DATABASE) {
  throw new Error('Missing required MySQL environment variables: MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE');
}

const config = {
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let pool: mysql.Pool;

if (process.env.NODE_ENV === "development") {
  // In development mode, use a global variable so that the value
  // is preserved across module reloads caused by HMR (Hot Module Replacement).
  const globalWithMySQL = global as typeof globalThis & {
    _mysqlPool?: mysql.Pool;
  };

  if (!globalWithMySQL._mysqlPool) {
    pool = mysql.createPool(config);
    globalWithMySQL._mysqlPool = pool;
  }
  pool = globalWithMySQL._mysqlPool;
} else {
  // In production mode, create pool
  pool = mysql.createPool(config);
}

// Export the pool
export default pool;

// Get the database connection for Better Auth adapter
export const getAuthDatabaseSync = () => {
  return pool;
};

// For compatibility, if needed
export const getDatabase = async () => {
  return pool;
};