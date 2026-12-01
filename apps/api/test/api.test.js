import { describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { queryStub } from './helpers/queryStub.js';

function fakeModels() {
  const State = {
    find: vi.fn(() => queryStub([{ slug: 'kerala', name: 'Kerala' }])),
    findOne: vi.fn(() => queryStub({ _id: 'state-id', slug: 'kerala', name: 'Kerala', isPublished: true })),
    countDocuments: vi.fn().mockResolvedValue(36),
  };
  const Destination = {
    find: vi.fn(() => queryStub([{ slug: 'alappuzha', stateId: 'state-id' }])),
    findOne: vi.fn(() => queryStub({ slug: 'alappuzha', stateId: { slug: 'kerala' } })),
    countDocuments: vi.fn().mockResolvedValue(108),
  };
  return { State, Destination };
}

describe('API health and security', () => {
  it('returns the liveness contract without a MongoDB connection', async () => {
    const app = createApp({ ...fakeModels(), databaseReady: () => false, enableLogging: false });
    const response = await request(app).get('/api/v1/health').expect(200);
    expect(response.body).toMatchObject({ success: true, status: 'ok', data: { service: 'travelbharat-api', database: 'disconnected' } });
    expect(response.headers['x-content-type-options']).toBe('nosniff');
  });

  it('reports database readiness as unavailable when disconnected', async () => {
    const app = createApp({ ...fakeModels(), databaseReady: () => false, enableLogging: false });
    const response = await request(app).get('/api/v1/health/ready').expect(503);
    expect(response.body).toMatchObject({ success: false, code: 'DATABASE_UNAVAILABLE' });
  });

  it('uses the common JSON error response for unknown routes', async () => {
    const app = createApp({ ...fakeModels(), databaseReady: () => true, enableLogging: false });
    const response = await request(app).get('/api/v1/missing').expect(404);
    expect(response.body).toMatchObject({ success: false, code: 'NOT_FOUND', errors: [] });
  });

  it('limits CORS response access to the configured frontend origin', async () => {
    const app = createApp({ ...fakeModels(), databaseReady: () => true, enableLogging: false });
    const allowed = await request(app).get('/api/v1/health').set('Origin', 'http://localhost:5173').expect(200);
    const blocked = await request(app).get('/api/v1/health').set('Origin', 'https://untrusted.example').expect(200);
    expect(allowed.headers['access-control-allow-origin']).toBe('http://localhost:5173');
    expect(blocked.headers['access-control-allow-origin']).toBeUndefined();
  });

  it('clearly marks future API modules as not implemented', async () => {
    const app = createApp({ ...fakeModels(), databaseReady: () => true, enableLogging: false });
    const response = await request(app).get('/api/v1/auth').expect(501);
    expect(response.body).toMatchObject({ success: false, code: 'FEATURE_NOT_IMPLEMENTED' });
  });
});

describe('public tourism endpoints', () => {
  it('returns paginated published states and passes a safe search filter to MongoDB', async () => {
    const { State, Destination } = fakeModels();
    const app = createApp({ State, Destination, databaseReady: () => true, enableLogging: false });
    const response = await request(app).get('/api/v1/states?page=2&limit=5&type=state&q=%5Btest%5D').expect(200);
    expect(response.body).toMatchObject({
      success: true,
      message: 'States retrieved successfully.',
      data: [{ slug: 'kerala' }],
      pagination: { page: 2, limit: 5, total: 36, totalPages: 8 },
    });
    const filter = State.find.mock.calls[0][0];
    expect(filter).toMatchObject({ $and: expect.arrayContaining([{ isPublished: true }, { type: 'state' }]) });
    const search = filter.$and.find((part) => part.$or)?.$or[0].name;
    expect(search).toBeInstanceOf(RegExp);
    expect(search.test('[test]')).toBe(true);
    expect(search.test('test')).toBe(false);
    expect(Destination.find).not.toHaveBeenCalled();
  });

  it('rejects invalid pagination and category input before querying models', async () => {
    const { State, Destination } = fakeModels();
    const app = createApp({ State, Destination, databaseReady: () => true, enableLogging: false });
    const pageResponse = await request(app).get('/api/v1/states?page=0').expect(400);
    const categoryResponse = await request(app).get('/api/v1/destinations?category=unknown').expect(400);
    expect(pageResponse.body).toMatchObject({ success: false, code: 'VALIDATION_ERROR' });
    expect(categoryResponse.body).toMatchObject({ success: false, code: 'VALIDATION_ERROR' });
    expect(State.find).not.toHaveBeenCalled();
    expect(Destination.find).not.toHaveBeenCalled();
  });

  it('filters destinations by published state, category, search, and pagination', async () => {
    const { State, Destination } = fakeModels();
    const app = createApp({ State, Destination, databaseReady: () => true, enableLogging: false });
    const response = await request(app).get('/api/v1/destinations?state=kerala&category=Nature&page=1&limit=2&q=backwater').expect(200);
    expect(response.body.pagination).toEqual({ page: 1, limit: 2, total: 108, totalPages: 54 });
    expect(State.findOne).toHaveBeenCalledWith({ slug: 'kerala', isPublished: true });
    const filter = Destination.find.mock.calls[0][0];
    expect(filter).toMatchObject({ $and: expect.arrayContaining([{ isPublished: true }, { stateId: 'state-id' }, { category: 'Nature' }]) });
  });

  it('does not return unpublished or missing state/destination detail records', async () => {
    const { State, Destination } = fakeModels();
    State.findOne.mockReturnValueOnce(queryStub(null));
    Destination.findOne.mockReturnValueOnce(queryStub(null));
    const app = createApp({ State, Destination, databaseReady: () => true, enableLogging: false });
    const stateResponse = await request(app).get('/api/v1/states/hidden-place').expect(404);
    const destinationResponse = await request(app).get('/api/v1/destinations/hidden-place').expect(404);
    expect(stateResponse.body.code).toBe('NOT_FOUND');
    expect(destinationResponse.body.code).toBe('NOT_FOUND');
  });

  it('returns a clear service-unavailable error for tourism reads without MongoDB', async () => {
    const app = createApp({ ...fakeModels(), databaseReady: () => false, enableLogging: false });
    const response = await request(app).get('/api/v1/states').expect(503);
    expect(response.body).toMatchObject({ success: false, code: 'DATABASE_UNAVAILABLE' });
  });
});
