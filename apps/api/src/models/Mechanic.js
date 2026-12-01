import { addressSchema, geoPointSchema, model, Schema } from './shared.js';

const workingHoursSchema = new Schema({
  day: { type: String, enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'], required: true },
  opensAt: { type: String, match: /^(?:[01]\d|2[0-3]):[0-5]\d$/ },
  closesAt: { type: String, match: /^(?:[01]\d|2[0-3]):[0-5]\d$/ },
  isClosed: { type: Boolean, default: false },
}, { _id: false });

const mechanicSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  businessName: { type: String, required: true, trim: true, minlength: 2, maxlength: 140 },
  description: { type: String, trim: true, maxlength: 2000 },
  phone: { type: String, required: true, trim: true, maxlength: 32 },
  address: { type: addressSchema, required: true },
  location: { type: geoPointSchema, required: true },
  serviceAreas: [{ type: String, trim: true, maxlength: 140 }],
  vehicleTypes: [{ type: String, enum: ['car', 'motorcycle', 'scooter', 'commercial', 'other'] }],
  services: [{ type: Schema.Types.ObjectId, ref: 'Service' }],
  workingHours: [workingHoursSchema],
  verificationStatus: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending', required: true },
  availabilityStatus: { type: String, enum: ['available', 'busy', 'offline'], default: 'offline', required: true },
  ratingAverage: { type: Number, min: 0, max: 5, default: 0 },
  ratingCount: { type: Number, min: 0, default: 0 },
}, { timestamps: true, strict: 'throw' });

mechanicSchema.index({ userId: 1 }, { unique: true });
mechanicSchema.index({ location: '2dsphere' });
mechanicSchema.index({ verificationStatus: 1, availabilityStatus: 1 });
mechanicSchema.index({ services: 1, vehicleTypes: 1 });

export default model('Mechanic', mechanicSchema);
