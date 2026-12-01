import { Router } from 'express';
import { createTourismController } from '../controllers/tourism.controller.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { assertDatabaseReady } from '../services/tourism.service.js';
import { listStatesQuerySchema, slugParamsSchema } from '../validators/tourism.validators.js';

export function createStateRoutes(service, isDatabaseReady) {
  const router = Router();
  const controller = createTourismController(service);
  router.use((_request, _response, next) => {
    try { assertDatabaseReady(isDatabaseReady); next(); } catch (error) { next(error); }
  });
  router.get('/', validateRequest(listStatesQuerySchema), controller.listStates);
  router.get('/:slug', validateRequest(slugParamsSchema, 'params'), controller.getState);
  return router;
}
