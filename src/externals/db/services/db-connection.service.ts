import getSqlInstance from '../index.js';

export class DatabaseService {
  private static instance: DatabaseService;
  private isConnected: boolean = false;

  private constructor() {}

  /**
   * Get singleton instance
   */
  public static getInstance(): DatabaseService {
    if (!DatabaseService.instance) {
      DatabaseService.instance = new DatabaseService();
    }
    return DatabaseService.instance;
  }

  /**
   * Get SQL instance (lazy loaded)
   */
  private getSqlInstance() {
    return getSqlInstance();
  }

  /**
   * Initialize database connection
   */
  public async connect(): Promise<boolean> {
    try {
      // Test the connection
      const sql = this.getSqlInstance();
      await sql`SELECT 1`;
      this.isConnected = true;
      console.log('✅ Database connected successfully');
      return true;
    } catch (error) {
      this.isConnected = false;
      console.error('❌ Database connection failed:', error);
      return false;
    }
  }

  /**
   * Execute a query
   */
  public async query<T = any>(query: string, params: any[] = []): Promise<T[]> {
    try {
      if (!this.isConnected) {
        await this.connect();
      }
      
      const sql = this.getSqlInstance();
      const result = await sql.unsafe(query, params);
      return result as unknown as T[];
    } catch (error) {
      console.error('❌ Query execution failed:', error);
      throw error;
    }
  }

  /**
   * Execute a parameterized query using template literals
   */
  public async execute<T = any>(queryFn: (sql: any) => Promise<T[]>): Promise<T[]> {
    try {
      if (!this.isConnected) {
        await this.connect();
      }
      
      const sql = this.getSqlInstance();
      return await queryFn(sql);
    } catch (error) {
      console.error('❌ Query execution failed:', error);
      throw error;
    }
  }

  /**
   * Get the raw SQL instance
   */
  public getSql() {
    return this.getSqlInstance();
  }

  /**
   * Check connection status
   */
  public isConnectionAlive(): boolean {
    return this.isConnected;
  }

  /**
   * Ping database to check if connection is still alive
   */
  public async ping(): Promise<boolean> {
    try {
      const sql = this.getSqlInstance();
      await sql`SELECT 1`;
      this.isConnected = true;
      return true;
    } catch (error) {
      this.isConnected = false;
      console.error('❌ Database ping failed:', error);
      return false;
    }
  }

  /**
   * Close database connection
   */
  public async disconnect(): Promise<void> {
    try {
      const sql = this.getSqlInstance();
      await sql.end();
      this.isConnected = false;
      console.log('✅ Database disconnected');
    } catch (error) {
      console.error('❌ Failed to disconnect from database:', error);
    }
  }

  /**
   * Begin transaction
   */
  public async beginTransaction() {
    const sql = this.getSqlInstance();
    return await sql.begin(async (sql: any) => {
      return sql;
    });
  }

  /**
   * Execute multiple queries in a transaction
   */
  public async transaction<T>(callback: (sql: any) => Promise<T>): Promise<T> {
    const sql = this.getSqlInstance();
    return await sql.begin(callback) as T;
  }
}

// Export singleton instance
export const dbService = DatabaseService.getInstance();
