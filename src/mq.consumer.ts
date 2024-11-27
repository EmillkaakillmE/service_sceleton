import { mqConnection } from './rabbit/consumer.rabbit';
import { queues } from './config';
import { AppDataSource } from './database';

async function listen() {
  //region TypeORM
  await AppDataSource.initialize();
  //endregion

  await mqConnection.connect();
  for (const queue of queues) {
    await mqConnection.consume(queue);
  }
}

listen().catch((err) => {
  console.log(err);
});
