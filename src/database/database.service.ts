import { Injectable } from '@nestjs/common';
import knex, { Knex } from 'knex';

@Injectable()
export class DatabaseService {
  private db: Knex;

  constructor() {
    const dbConfig: Knex.Config = {
      client: 'mysql2',
      connection: {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'nst_db',
        port: parseInt(process.env.DB_PORT || '3306'),
      },
    };

    const conn = dbConfig.connection as any;
    console.log('Database service initializing with config:', {
      host: conn.host,
      user: conn.user,
      password: conn.password ? '***' : 'undefined',
      database: conn.database,
      port: conn.port,
    });

    this.db = knex(dbConfig);
  }

  getConnection(): Knex {
    return this.db;
  }

  async ping(): Promise<boolean> {
    try {
      const result = await this.db.raw('SELECT 1');
      console.log('Ping result:', result);
      return true;
    } catch (error) {
      console.error('Ping error:', error.message);
      return false;
    }
  }

  async closeConnection(): Promise<void> {
    await this.db.destroy();
  }
}
