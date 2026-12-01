import { addressSchema, geoPointSchema, model, Schema } from './shared.js';

const bookingSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  mechanicId: { type: Schema.Types.ObjectId, ref: 'Mechanic', required: true, index: true },
  serviceId: { type: Schema.Types.ObjectId, ref: 'Service', required: true },
  vehicleDetails: {
    type: { type: String, enum: ['car', 'motorcycle', 'scooter', 'commercial', 'other'], required: true },
    make: { type: String, trim: true, maxlength: 100 },
    model: { type: String, trim: true, maxlength: 100 },
    registrationNumber: { type: String, trim: true, uppercase: true, maxlength: 20 },
  },
  location: { point: { type: geoPointSchema, required: true }, address: { type: addressSchema, required: true }, landmark: { type: String, trim: true, maxlength: 240 } },
  scheduledAt: { type: Date },
  priceEstimate: { type: Number, min: 0, max: 10000000 },
  status: { type: String, enum: ['requested', 'accepted', 'en_route', 'in_progress', 'completed', 'declined', 'cancelled'], default: 'requested', required: true },
  notes: { type: String, trim: true, maxlength: 2000 },
}, { timestamps: true, strict: 'throw' });

bookingSchema.index({ userId: 1, createdAt: -1 });
bookingSchema.index({ mechanicId: 1, status: 1, createdAt: -1 });

export default model('Booking', bookingSchema);
