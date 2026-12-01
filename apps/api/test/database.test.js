import mongoose from 'mongoose';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { connectDatabase } from '../src/config/database.js';
import { parseEnvironment } from '../src/config/env.js';

afterEach(() => vi.restoreAllMocks());

describe('database startup and environment validation', () => {
  it('allows local development to start without MongoDB configured', async () => {
    await expect(connectDatabase(undefined)).resolves.toBeNull();
  });

  it('requires a MongoDB URI in production and validates the URI scheme', () => {
    expect(() => parseEnvironment({ NODE_ENV: 'production' })).toThrow(/MONGODB_URI is required in production/);
    expect(() => parseEnvironment({ MONGODB_URI: 'https://example.com/db' })).toThrow(/must use the mongodb/);
    expect(parseEnvironment({ NODE_ENV: 'production', MONGODB_URI: 'mongodb+srv://user:pass@cluster.example/db' }).mongoUri)
      .toBe('mongodb+srv://user:pass@cluster.example/db');
  });

  it('sanitizes database connection failures instead of echoing the URI', async () => {
    vi.spyOn(mongoose, 'connect').mockRejectedValueOnce(new Error('failed for mongodb://user:secret@cluster.invalid/db'));
    vi.spyOn(mongoose, 'disconnect').mockResolvedValueOnce(mongoose);
    let connectionError;
    try {
      await connectDatabase('mongodb://user:secret@cluster.invalid/db');
    } catch (error) {
      connectionError = error;
    }
    expect(connectionError.message).toBe('MongoDB connection failed (Error). Check MONGODB_URI, Atlas network access, and database credentials.');
    expect(connectionError.message).not.toContain('secret');
  });
});
