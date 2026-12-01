import { ApiError } from '../utils/apiError.js';

export function validateRequest(schema, source = 'query') {
  return (request, _response, next) => {
    const result = schema.safeParse(request[source]);
    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.join('.') || source,
        message: issue.message,
      }));
      return next(new ApiError(400, 'Request validation failed.', 'VALIDATION_ERROR', errors));
    }
    request.validated ??= {};
    request.validated[source] = result.data;
    return next();
  };
}
