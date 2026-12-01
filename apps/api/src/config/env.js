import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),

  PORT: z.coerce.number().int().min(1).max(65535).default(5000),

  WEB_ORIGIN: z.string().default('http://localhost:5173'),

  MONGODB_URI: z.string().trim().optional().transform((value) => value || undefined),

  MONGODB_SERVER_SELECTION_TIMEOUT_MS: z.coerce
    .number()
    .int()
    .min(1000)
    .max(60000)
    .default(10000),

  RATE_LIMIT_MAX: z.coerce.number().int().min(1).max(10000).default(300),
}).superRefine((values, context) => {
  if (values.NODE_ENV === 'production' && !values.MONGODB_URI) {
    context.addIssue({
      code: 'custom',
      path: ['MONGODB_URI'],
      message: 'is required in production',
    });
  }

  if (
    values.MONGODB_URI &&
    !/^mongodb(?:\+srv)?:\/\//i.test(values.MONGODB_URI)
  ) {
    context.addIssue({
      code: 'custom',
      path: ['MONGODB_URI'],
      message: 'must use the mongodb:// or mongodb+srv:// scheme',
    });
  }
});

export function parseEnvironment(source) {
  const parsed = envSchema.safeParse(source);

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.') || 'environment'} ${issue.message}`)
      .join('; ');

    throw new Error(`Invalid API environment configuration: ${details}`);
  }

  return Object.freeze({
    nodeEnv: parsed.data.NODE_ENV,
    port: parsed.data.PORT,
    webOrigins: parsed.data.WEB_ORIGIN
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean),
    mongoUri: parsed.data.MONGODB_URI,
    mongoServerSelectionTimeoutMs:
      parsed.data.MONGODB_SERVER_SELECTION_TIMEOUT_MS,
    rateLimitMax: parsed.data.RATE_LIMIT_MAX,
  });
}

export const env = parseEnvironment(process.env);
