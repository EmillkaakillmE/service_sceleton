import dotenv from 'dotenv';

import { test } from '../rabbit/controller';

dotenv.config();

export type QueueCallback = (msg: string) => any;

export type QueueConfig = {
  name: string;
  exchange?: string | null;
  routingKey?: string | null;
  method: QueueCallback;
};

export const consumerConfig = {
  rmqUser: String(process.env.RABBITMQ_USERNAME),
  rmqPass: String(process.env.RABBITMQ_PASSWORD),
  rmqHost: String(process.env.RABBITMQ_HOST),
  rmqPort: String(process.env.RABBITMQ_PORT),
  prefix: String(process.env.RABBITMQ_PREFIX),
  errorQueue: 'error_queue',
};

export const queues: QueueConfig[] = [
  {
    name: 'test',
    exchange: null,
    routingKey: null,
    method: test,
  },
];
