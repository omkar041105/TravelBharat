import cors from 'cors';
import express from 'express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import { isDatabaseConnected } from './config/database.js';
import * as models from './models/index.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { createDestinationRoutes } from './routes/destinations.routes.js';
import { createFutureRoutes } from './routes/future.routes.js';
import healthRoutes from './routes/health.routes.js';
import { createStateRoutes } from './routes/states.routes.js';
import { createTourismService } from './services/tourism.service.js';
import { errorResponse, successResponse } from './utils/response.js';

const futureFeatures = ['auth', 'users', 'trips', 'mechanics', 'services', 'bookings', 'assistance', 'reviews', 'notifications', 'admin'];

export function createApp({ State = models.State, Destination = models.Destination, databaseReady = isDatabaseConnected, enableLogging = env.nodeEnv !== 'test' } = {}) {
  const app = express();
  const tourismService = createTourismService({ State, Destination });

  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors({
    credentials: true,
    origin(origin, callback) {
      if (!origin || env.webOrigins.includes(origin)) return callback(null, true);
      return callback(null, false);
    },
  }));
  if (enableLogging) app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'));
  app.use(express.json({ limit: '100kb' }));
  app.use(express.urlencoded({ extended: false, limit: '50kb' }));
  app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: env.rateLimitMax,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (_request, response) => errorResponse(response, { status: 429, message: 'Too many requests. Please try again later.', code: 'RATE_LIMITED' }),
  }));

  app.get('/api/v1', (_request, response) => successResponse(response, {
    message: 'TravelBharat API v1.',
    data: { name: 'TravelBharat API', version: 'v1' },
  }));
  app.use('/api/v1/health', healthRoutes);
  app.use('/api/v1/states', createStateRoutes(tourismService, databaseReady));
  app.use('/api/v1/destinations', createDestinationRoutes(tourismService, databaseReady));
  for (const feature of futureFeatures) app.use(`/api/v1/${feature}`, createFutureRoutes(feature));

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}

const app = createApp();
export default app;
