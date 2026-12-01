import { Router } from 'express';
import { ApiError } from '../utils/apiError.js';

export function createFutureRoutes(feature) {
  const router = Router();
  router.use((_request, _response, next) => {
    next(new ApiError(501, `The ${feature} API is planned but not implemented yet.`, 'FEATURE_NOT_IMPLEMENTED'));
  });
  return router;
}
