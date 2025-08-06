import postgres from 'postgres'

// Function to get connection string lazily
const getConnectionString = () => {
  const connectionString = process.env.DATABASE_URL || "";
  
  if (!process.env.DATABASE_URL) {
    console.warn('⚠️  DATABASE_URL not found in environment variables');
    throw new Error('DATABASE_URL environment variable is required');
  }
  
  return connectionString;
};

// Create connection instance lazily
let sql: ReturnType<typeof postgres> | null = null;

const getSqlInstance = () => {
  if (!sql) {
    const connectionString = getConnectionString();
    sql = postgres(connectionString);
  }
  return sql;
};

export default getSqlInstance;