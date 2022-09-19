import { Express } from 'express';
import { routeLogger } from '../middleware/routeLogger';
export function handleRouteLogger(app: Express) {
  app.use(routeLogger);
}
