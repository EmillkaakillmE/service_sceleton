import dotenv from 'dotenv';
import { createClient } from 'redis';

dotenv.config();
const redisConfig = {
  url: `redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`,
};

export const redisServer = createClient(redisConfig);
