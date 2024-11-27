import express, {
  Express,
  json,
  NextFunction,
  Request,
  Response,
} from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import { AppDataSource } from './database';
import { routes } from './routes';
import { responder, publisher } from './cote';
import { redisServer } from './config';
import { subscribeAll } from './redis/subscriber';

dotenv.config();

async function bootstrap() {
  //region TypeORM
  await AppDataSource.initialize();
  //endregion

  //region Express
  const app: Express = express();
  const port = process.env.PORT || 3000;

  app.use(json());
  app.use(express.urlencoded({ extended: true }));
  app.use(
    cors({
      origin: '*',
      methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
      preflightContinue: false,
      optionsSuccessStatus: 204,
    })
  );

  app.use('/', routes);

  app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    if (err) {
      res.status(500).send({
        error: err?.message,
      });
    } else {
      next();
    }
  });

  app.listen(port, () => {
    console.log(`[server]: Server is running at http://localhost:${port}`);
  });
  //endregion

  //region Cote
  responder.on('cote:removed', () => {
    console.log('Cote has been removed');
  });

  publisher.on('published', (event) => {
    console.log(event);
  });
  //endregion

  //region Redis
  await redisServer.connect();
  subscribeAll(redisServer);
  //endregion
}

bootstrap().catch((err: Error) => {
  console.error(err);
});
