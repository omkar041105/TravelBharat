import { model, Schema } from './shared.js';

const destinationSchema = new Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 140 },
  slug: { type: String, required: true, trim: true, lowercase: true, match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/ },
  stateId: { type: Schema.Types.ObjectId, ref: 'State', required: true, index: true },
  description: { type: String, required: true, trim: true, maxlength: 2000 },
  category: { type: String, required: true, trim: true, enum: ['Mountains', 'Coast', 'Heritage', 'Spiritual', 'Wildlife', 'Adventure', 'Nature', 'Culture', 'Desert'] },
  location: { type: String, required: true, trim: true, maxlength: 240 },
  images: [{
    src: { type: String, required: true, trim: true, maxlength: 2048 },
    alt: { type: String, required: true, trim: true, maxlength: 300 },
    sourcePage: { type: String, trim: true, maxlength: 2048 },
  }],
  bestTimeToVisit: { type: String, required: true, trim: true, maxlength: 300 },
  attractions: [{ type: String, trim: true, maxlength: 180 }],
  activities: [{ type: String, trim: true, maxlength: 180 }],
  travelTips: [{ type: String, trim: true, maxlength: 500 }],
  isPublished: { type: Boolean, default: false, index: true },
}, { timestamps: true, strict: 'throw' });

destinationSchema.index({ stateId: 1, slug: 1 }, { unique: true });
destinationSchema.index({ isPublished: 1, category: 1, name: 1 });
destinationSchema.index({ name: 'text', description: 'text', location: 'text', attractions: 'text' });

export default model('Destination', destinationSchema);
