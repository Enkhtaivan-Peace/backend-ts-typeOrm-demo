import express, { Express } from 'express';
import dotenv from 'dotenv';
import { Database } from './config/db';
import { handleRoutes } from './handlers/routeHandler';
import { handleErrors } from './handlers/errorHandler';
import { handleRouteLogger } from './handlers/logHandler';
import colors from 'colors';
colors.enable();
dotenv.config();
const app: Express = express();
const port = process.env.PORT;

const instanceDb = new Database();

handleRouteLogger(app);
handleRoutes(app);
handleErrors(app);

if (instanceDb) {
  app.listen(port, () => {
    console.log(`${port}: порт дээр сервэр аслаа ...`.rainbow);
  });
}
