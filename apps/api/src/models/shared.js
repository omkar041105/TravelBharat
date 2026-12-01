import mongoose from 'mongoose';

export const { Schema } = mongoose;

export const geoPointSchema = new Schema({
  type: { type: String, enum: ['Point'], default: 'Point', required: true },
  coordinates: {
    type: [Number],
    required: true,
    validate: {
      validator: (coordinates) => Array.isArray(coordinates)
        && coordinates.length === 2
        && Number.isFinite(coordinates[0])
        && Number.isFinite(coordinates[1])
        && coordinates[0] >= -180 && coordinates[0] <= 180
        && coordinates[1] >= -90 && coordinates[1] <= 90,
      message: 'Coordinates must be [longitude, latitude] within valid ranges.',
    },
  },
}, { _id: false });

export const addressSchema = new Schema({
  line1: { type: String, trim: true, maxlength: 180 },
  line2: { type: String, trim: true, maxlength: 180 },
  city: { type: String, trim: true, maxlength: 100 },
  district: { type: String, trim: true, maxlength: 100 },
  state: { type: String, trim: true, maxlength: 100 },
  postalCode: { type: String, trim: true, maxlength: 20 },
  country: { type: String, trim: true, maxlength: 80, default: 'India' },
}, { _id: false });

export function model(name, schema) {
  return mongoose.models[name] || mongoose.model(name, schema);
}
