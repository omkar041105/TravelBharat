import { model, Schema } from './shared.js';

const reviewSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  mechanicId: { type: Schema.Types.ObjectId, ref: 'Mechanic', required: true },
  bookingId: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
  rating: { type: Number, required: true, min: 1, max: 5, validate: { validator: Number.isInteger, message: 'Rating must be an integer from 1 to 5.' } },
  comment: { type: String, trim: true, maxlength: 2000 },
}, { timestamps: true, strict: 'throw' });

reviewSchema.index({ bookingId: 1 }, { unique: true });
reviewSchema.index({ mechanicId: 1, createdAt: -1 });

export default model('Review', reviewSchema);
