import mongoose from 'mongoose';
import { describe, expect, it } from 'vitest';
import { AssistanceRequest, Booking, Destination, Favourite, Mechanic, Notification, Review, Service, State, Trip, User } from '../src/models/index.js';
import { buildTourismSeedPayload } from '../src/services/tourismSeedData.js';

describe('Mongoose model validation', () => {
  it('requires valid user credentials and never serializes password hashes', async () => {
    const invalid = new User({ name: 'A', email: 'bad', passwordHash: 'short' });
    await expect(invalid.validate()).rejects.toMatchObject({ name: 'ValidationError' });
    const user = new User({ name: 'Travel User', email: 'USER@example.com', passwordHash: '$2b$12$examplehashlongenoughforserializationtest', role: 'user' });
    expect(user.toJSON()).not.toHaveProperty('passwordHash');
    expect(user.email).toBe('user@example.com');
  });

  it('validates state/destination slug, type, reference, and category fields', async () => {
    const state = new State({ name: 'Kerala', slug: 'not valid', type: 'province', capital: '', introduction: '', overview: '', heroImage: {}, bestTimeToVisit: '', culture: '' });
    await expect(state.validate()).rejects.toMatchObject({ name: 'ValidationError' });
    const destination = new Destination({ name: 'Sample', slug: 'sample', stateId: new mongoose.Types.ObjectId(), description: 'A valid description', category: 'Unknown', location: 'India', images: [], bestTimeToVisit: 'All year' });
    await expect(destination.validate()).rejects.toMatchObject({ name: 'ValidationError' });
  });

  it('requires valid GeoJSON coordinates and restricts mechanic approval/status values', async () => {
    const mechanic = new Mechanic({
      userId: new mongoose.Types.ObjectId(), businessName: 'Roadside Shop', phone: '1234567890',
      address: { city: 'Pune', state: 'Maharashtra' }, location: { type: 'Point', coordinates: [181, 20] },
      verificationStatus: 'approved-without-review',
    });
    await expect(mechanic.validate()).rejects.toMatchObject({ name: 'ValidationError' });
  });

  it('enforces rating range, unique-review relationship index, and valid booking status', async () => {
    const review = new Review({ userId: new mongoose.Types.ObjectId(), mechanicId: new mongoose.Types.ObjectId(), bookingId: new mongoose.Types.ObjectId(), rating: 6 });
    await expect(review.validate()).rejects.toMatchObject({ name: 'ValidationError' });
    expect(Review.schema.indexes().some(([keys, options]) => keys.bookingId === 1 && options.unique)).toBe(true);
    expect(Booking.schema.path('status').enumValues).toContain('completed');
    expect(Service.schema.path('category').enumValues).toContain('towing');
    expect(Notification.schema.path('type').enumValues).toContain('assistance');
    expect(Favourite.schema.indexes().some(([keys, options]) => keys.userId === 1 && keys.destinationId === 1 && options.unique)).toBe(true);
    expect(Trip.schema.indexes().some(([keys]) => keys.userId === 1)).toBe(true);
    expect(AssistanceRequest.schema.indexes().some(([keys]) => keys.location === '2dsphere')).toBe(true);
  });

  it('rejects trips whose end date precedes their start date', async () => {
    const trip = new Trip({
      userId: new mongoose.Types.ObjectId(),
      title: 'A short trip',
      startDate: new Date('2026-05-10T00:00:00Z'),
      endDate: new Date('2026-05-09T00:00:00Z'),
    });
    await expect(trip.validate()).rejects.toMatchObject({ name: 'ValidationError' });
  });
});

describe('tourism seed mapping', () => {
  it('maps and validates all curated regions and destinations without destructive operations', async () => {
    const { states, destinations } = buildTourismSeedPayload();
    expect(states).toHaveLength(36);
    expect(destinations).toHaveLength(108);
    expect(new Set(states.map((state) => state.slug)).size).toBe(36);
    expect(new Set(destinations.map((destination) => `${destination.stateSlug}:${destination.slug}`)).size).toBe(108);
    expect(states.every((state) => state.isPublished && state.heroImage.src)).toBe(true);
    expect(destinations.every((destination) => destination.isPublished && destination.images.length === 1)).toBe(true);
    const idBySlug = new Map(states.map((state) => [state.slug, new mongoose.Types.ObjectId()]));
    await Promise.all(states.map((state) => new State(state).validate()));
    await Promise.all(destinations.map(({ stateSlug, ...destination }) => new Destination({ ...destination, stateId: idBySlug.get(stateSlug) }).validate()));
  });
});
