import { z } from 'zod';

const paginationFields = {
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(12),
  q: z.string().trim().max(100).optional(),
};

export const listStatesQuerySchema = z.object({
  ...paginationFields,
  type: z.enum(['state', 'union-territory']).optional(),
}).strict();

export const listDestinationsQuerySchema = z.object({
  ...paginationFields,
  state: z.string().trim().min(1).max(100).optional(),
  category: z.enum(['Mountains', 'Coast', 'Heritage', 'Spiritual', 'Wildlife', 'Adventure', 'Nature', 'Culture', 'Desert']).optional(),
}).strict();

export const slugParamsSchema = z.object({ slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Must be a valid slug.') }).strict();
