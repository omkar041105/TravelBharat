import { connectDatabase, disconnectDatabase } from '../config/database.js';
import { env } from '../config/env.js';
import * as models from '../models/index.js';

async function createIndexes() {
  if (!env.mongoUri) throw new Error('Set MONGODB_URI in apps/api/.env before creating database indexes.');
  await connectDatabase();
  const names = [];
  for (const [name, model] of Object.entries(models)) {
    await model.createIndexes();
    names.push(name);
  }
  console.info(`Created declared indexes for: ${names.join(', ')}.`);
}

createIndexes()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectDatabase().catch((error) => console.error(`Database shutdown failed (${error.name}).`));
  });
