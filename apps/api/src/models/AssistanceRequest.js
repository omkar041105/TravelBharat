import { addressSchema, geoPointSchema, model, Schema } from './shared.js';

const assistanceRequestSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  vehicleDetails: {
    type: { type: String, enum: ['car', 'motorcycle', 'scooter', 'commercial', 'other'], required: true },
    make: { type: String, trim: true, maxlength: 100 },
    model: { type: String, trim: true, maxlength: 100 },
    registrationNumber: { type: String, trim: true, uppercase: true, maxlength: 20 },
  },
  issueCategory: { type: String, required: true, enum: ['tyre', 'battery', 'engine', 'towing', 'fuel', 'general', 'other'] },
  description: { type: String, required: true, trim: true, maxlength: 2000 },
  location: { point: { type: geoPointSchema, required: true }, address: { type: addressSchema, required: true }, landmark: { type: String, trim: true, maxlength: 240 } },
  imageAttachments: [{ url: { type: String, required: true, trim: true, maxlength: 2048 }, publicId: { type: String, trim: true, maxlength: 240 } }],
  assignedMechanicId: { type: Schema.Types.ObjectId, ref: 'Mechanic' },
  status: { type: String, enum: ['requested', 'assigned', 'accepted', 'en_route', 'in_progress', 'completed', 'cancelled'], default: 'requested', required: true },
  requestedAt: { type: Date, default: Date.now, required: true },
}, { timestamps: true, strict: 'throw' });

assistanceRequestSchema.index({ location: '2dsphere' });
assistanceRequestSchema.index({ userId: 1, requestedAt: -1 });
assistanceRequestSchema.index({ assignedMechanicId: 1, status: 1, requestedAt: -1 });

export default model('AssistanceRequest', assistanceRequestSchema);
