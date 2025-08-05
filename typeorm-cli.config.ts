import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { existsSync } from 'fs';

dotenv.config();

// Verifica se estamos em ambiente de produção (dist existe) ou desenvolvimento
const isProduction = existsSync('./dist');
const migrationsPath = isProduction ? 'dist/migrations/*.js' : 'migrations/*.ts';

export default new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '5432', 10),
  username: process.env.DATABASE_USERNAME || 'postgres',
  password: process.env.DATABASE_PASSWORD || 'postgres',
  database: process.env.DATABASE_NAME || 'postgres',
  entities: [],
  migrations: [migrationsPath],
});
