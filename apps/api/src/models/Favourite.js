import { model, Schema } from './shared.js';

const favouriteSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  destinationId: { type: Schema.Types.ObjectId, ref: 'Destination', required: true },
}, { timestamps: true, strict: 'throw' });

favouriteSchema.index({ userId: 1, destinationId: 1 }, { unique: true });
favouriteSchema.index({ userId: 1, createdAt: -1 });

export default model('Favourite', favouriteSchema);
