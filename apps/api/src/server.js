import app from './app.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';
import { env } from './config/env.js';

async function startServer() {
  await connectDatabase();
  if (!env.mongoUri) console.warn('MONGODB_URI is not set; tourism database endpoints will return 503 until configured.');

  const server = app.listen(env.port, () => {
    console.info(`TravelBharat API listening on http://localhost:${env.port}`);
  });

  let shuttingDown = false;
  async function shutdown(signal) {
    if (shuttingDown) return;
    shuttingDown = true;
    console.info(`${signal} received; closing API server.`);
    server.close(async (error) => {
      if (error) console.error('HTTP server close failed:', error.name);
      try {
        await disconnectDatabase();
        process.exitCode = error ? 1 : 0;
      } catch (disconnectError) {
        console.error('Database shutdown failed:', disconnectError.name);
        process.exitCode = 1;
      }
    });
  }

  process.once('SIGINT', () => { void shutdown('SIGINT'); });
  process.once('SIGTERM', () => { void shutdown('SIGTERM'); });
}

startServer().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
