import { connectDatabase, disconnectDatabase } from '../config/database.js';
import { env } from '../config/env.js';
import { Destination, State } from '../models/index.js';
import { buildTourismSeedPayload } from '../services/tourismSeedData.js';

async function seedTourism() {
  if (!env.mongoUri) throw new Error('Set MONGODB_URI in apps/api/.env before running the explicit tourism seed command.');
  await connectDatabase();
  const { states, destinations } = buildTourismSeedPayload();

  for (const state of states) {
    await State.updateOne({ slug: state.slug }, { $setOnInsert: state }, { upsert: true, runValidators: true });
  }

  const storedStates = await State.find({ slug: { $in: states.map(({ slug }) => slug) } }).select('_id slug').lean();
  const idBySlug = new Map(storedStates.map((state) => [state.slug, state._id]));
  const operations = destinations.map((destination) => {
    const stateId = idBySlug.get(destination.stateSlug);
    if (!stateId) throw new Error(`Could not resolve seeded state ${destination.stateSlug}.`);
    const fields = { ...destination };
    delete fields.stateSlug;
    return {
      updateOne: {
        filter: { stateId, slug: fields.slug },
        update: { $setOnInsert: { ...fields, stateId } },
        upsert: true,
      },
    };
  });
  const destinationResult = await Destination.bulkWrite(operations, { ordered: true });
  const stateCount = await State.countDocuments({ slug: { $in: states.map(({ slug }) => slug) } });
  const destinationCount = await Destination.countDocuments({ stateId: { $in: storedStates.map(({ _id }) => _id) } });

  console.info(JSON.stringify({
    result: 'Tourism seed completed. Existing records were preserved; only missing stable slugs were inserted.',
    statesPresent: stateCount,
    destinationsPresent: destinationCount,
    statesInCatalog: states.length,
    destinationsInCatalog: destinations.length,
    destinationsInserted: destinationResult.upsertedCount,
  }, null, 2));
}

seedTourism()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectDatabase().catch((error) => console.error(`Database shutdown failed (${error.name}).`));
  });
