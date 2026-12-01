import { model, Schema } from './shared.js';

const serviceSchema = new Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
  description: { type: String, trim: true, maxlength: 1000 },
  category: { type: String, required: true, trim: true, enum: ['tyre', 'battery', 'engine', 'towing', 'fuel', 'general', 'other'] },
  supportedVehicleTypes: [{ type: String, enum: ['car', 'motorcycle', 'scooter', 'commercial', 'other'] }],
  isActive: { type: Boolean, default: true, required: true },
}, { timestamps: true, strict: 'throw' });

serviceSchema.index({ category: 1, isActive: 1, name: 1 });

export default model('Service', serviceSchema);
