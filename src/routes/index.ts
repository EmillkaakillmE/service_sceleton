import express from 'express';

import { userRoute } from './user.route';

export const routes = express.Router();

routes.use(userRoute);
