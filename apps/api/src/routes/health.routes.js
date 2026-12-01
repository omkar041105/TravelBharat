import { Router } from 'express';
import { isDatabaseConnected } from '../config/database.js';
import { ApiError } from '../utils/apiError.js';
import { successResponse } from '../utils/response.js';

const router = Router();

router.get('/', (_request, response) => {
  return response.status(200).json({
    success: true,
    status: 'ok',
    message: 'API is healthy.',
    data: { service: 'travelbharat-api', timestamp: new Date().toISOString(), uptimeSeconds: Math.floor(process.uptime()), database: isDatabaseConnected() ? 'connected' : 'disconnected' },
  });
});

router.get('/ready', (_request, response, next) => {
  if (!isDatabaseConnected()) return next(new ApiError(503, 'Database connection is not ready.', 'DATABASE_UNAVAILABLE'));
  return successResponse(response, { message: 'API and database are ready.', data: { status: 'ready' } });
});

export default router;
