export function successResponse(response, { status = 200, message, data, pagination }) {
  const payload = { success: true, message, data };
  if (pagination) payload.pagination = pagination;
  return response.status(status).json(payload);
}

export function errorResponse(response, { status = 500, message, code = 'INTERNAL_ERROR', errors = [] }) {
  return response.status(status).json({ success: false, message, code, errors });
}
