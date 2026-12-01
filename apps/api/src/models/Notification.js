import { model, Schema } from './shared.js';

const notificationSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, trim: true, maxlength: 160 },
  message: { type: String, required: true, trim: true, maxlength: 1000 },
  type: { type: String, required: true, enum: ['booking', 'assistance', 'trip', 'system', 'account'] },
  isRead: { type: Boolean, default: false, required: true },
}, { timestamps: true, strict: 'throw' });

notificationSchema.index({ userId: 1, isRead: 1, createdAt: -1 });

export default model('Notification', notificationSchema);
