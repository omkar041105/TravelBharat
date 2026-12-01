import { ApiError } from '../utils/apiError.js';
import { successResponse } from '../utils/response.js';

export function createTourismController(service) {
  return {
    listStates: async (request, response) => {
      const result = await service.listStates(request.validated.query);
      return successResponse(response, { message: 'States retrieved successfully.', ...result });
    },
    getState: async (request, response) => {
      const state = await service.getStateBySlug(request.validated.params.slug);
      if (!state) throw new ApiError(404, 'State or Union Territory was not found.', 'NOT_FOUND');
      return successResponse(response, { message: 'State retrieved successfully.', data: state });
    },
    listDestinations: async (request, response) => {
      const result = await service.listDestinations(request.validated.query);
      return successResponse(response, { message: 'Destinations retrieved successfully.', ...result });
    },
    getDestination: async (request, response) => {
      const destination = await service.getDestinationBySlug(request.validated.params.slug);
      if (!destination) throw new ApiError(404, 'Destination was not found.', 'NOT_FOUND');
      return successResponse(response, { message: 'Destination retrieved successfully.', data: destination });
    },
  };
}
