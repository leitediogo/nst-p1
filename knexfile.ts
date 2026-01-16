import type { Knex } from 'knex';

const config: { [key: string]: Knex.Config } = {
  development: {
    client: 'mysql2',
    connection: {
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'mysql',
      password: process.env.DB_PASSWORD || 'mysql',
      database: process.env.DB_NAME || 'nst_db',
      port: parseInt(process.env.DB_PORT || '3306'),
    },
    migrations: {
      extension: 'ts',
      directory: './src/migrations',
    },
    seeds: {
      extension: 'ts',
      directory: './src/seeds',
    },
  },
  production: {
    client: 'mysql2',
    connection: {
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME,
      port: parseInt(process.env.DB_PORT || '3306'),
    },
    migrations: {
      extension: 'ts',
      directory: './dist/migrations',
    },
  },
};

export default config;
