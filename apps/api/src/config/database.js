import mongoose from 'mongoose';
import { env } from './env.js';
import { setServers } from 'node:dns';

if (env.nodeEnv !== 'production') {
  setServers(['8.8.8.8', '1.1.1.1']);
}

mongoose.set('bufferCommands', false);

export async function connectDatabase(uri = env.mongoUri) {
  if (!uri) {
    if (env.nodeEnv === 'production') {
      throw new Error('MONGODB_URI is required before starting the API in production.');
    }
    return null;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: env.mongoServerSelectionTimeoutMs,
      autoIndex: env.nodeEnv !== 'production',
    });
    console.info('MongoDB connection established.');
    return mongoose.connection;
  } catch (error) {
    console.error('MongoDB diagnostic error:');
    console.error('Error name:', error?.name);
    console.error('Error message:', error?.message);

    await mongoose.disconnect().catch(() => { });

    const reason = error?.name || 'connection error';

    throw new Error(
      `MongoDB connection failed (${reason}). Check MONGODB_URI, Atlas network access, and database credentials.`
    );
  }
}


export async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) await mongoose.disconnect();
}

export function isDatabaseConnected() {
  return mongoose.connection.readyState === 1;
}
