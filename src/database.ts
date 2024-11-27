import dotenv from 'dotenv';
import { DataSource } from 'typeorm';
import { join } from 'path';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '3306'),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  synchronize: Boolean(parseInt(process.env.DB_SYNC || '0')),
  logging: Boolean(parseInt(process.env.DB_LOG || '0')),
  entities: [join(__dirname, 'entities', '*.{ts,js}')],
  subscribers: [],
  migrations: [],
});
