import mongoose from 'mongoose';
import { ApiError } from '../utils/apiError.js';
import { errorResponse } from '../utils/response.js';

export function notFoundHandler(request, _response, next) {
  next(new ApiError(404, `Route ${request.method} ${request.path} was not found.`, 'NOT_FOUND'));
}

export function errorHandler(error, _request, response, _next) {
  if (response.headersSent) return;

  if (error instanceof ApiError) {
    return errorResponse(response, {
      status: error.statusCode,
      message: error.message,
      code: error.code,
      errors: error.errors,
    });
  }

  if (error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError) {
    const errors = error instanceof mongoose.Error.ValidationError
      ? Object.values(error.errors).map((item) => ({ field: item.path, message: item.message }))
      : [{ field: error.path, message: 'The supplied value is invalid.' }];
    return errorResponse(response, { status: 400, message: 'Request data is invalid.', code: 'INVALID_DATA', errors });
  }

  if (error?.code === 11000) {
    return errorResponse(response, { status: 409, message: 'A record with those unique values already exists.', code: 'DUPLICATE_RECORD' });
  }

  if (error instanceof SyntaxError && 'body' in error) {
    return errorResponse(response, { status: 400, message: 'Request body must contain valid JSON.', code: 'INVALID_JSON' });
  }

  if (error?.type === 'entity.too.large') {
    return errorResponse(response, { status: 413, message: 'Request body is too large.', code: 'PAYLOAD_TOO_LARGE' });
  }

  console.error('Unhandled API error:', envSafeErrorName(error));
  return errorResponse(response, {
    status: 500,
    message: 'An unexpected server error occurred.',
    code: 'INTERNAL_ERROR',
  });
}

function envSafeErrorName(error) {
  return error?.name || 'Error';
}
