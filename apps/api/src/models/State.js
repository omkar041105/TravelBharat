import { model, Schema } from './shared.js';

const stateSchema = new Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
  slug: { type: String, required: true, trim: true, lowercase: true, match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/ },
  type: { type: String, enum: ['state', 'union-territory'], required: true },
  capital: { type: String, required: true, trim: true, maxlength: 160 },
  introduction: { type: String, required: true, trim: true, maxlength: 500 },
  overview: { type: String, required: true, trim: true, maxlength: 5000 },
  heroImage: {
    src: { type: String, required: true, trim: true, maxlength: 2048 },
    alt: { type: String, required: true, trim: true, maxlength: 300 },
  },
  bestTimeToVisit: { type: String, required: true, trim: true, maxlength: 500 },
  food: [{ type: String, trim: true, maxlength: 160 }],
  culture: { type: String, required: true, trim: true, maxlength: 3000 },
  travelTips: [{ type: String, trim: true, maxlength: 500 }],
  historicalAttractions: [{ type: String, trim: true, maxlength: 180 }],
  naturalAttractions: [{ type: String, trim: true, maxlength: 180 }],
  religiousAttractions: [{ type: String, trim: true, maxlength: 180 }],
  popularActivities: [{ type: String, trim: true, maxlength: 180 }],
  isPublished: { type: Boolean, default: false, index: true },
}, { timestamps: true, strict: 'throw' });

stateSchema.index({ slug: 1 }, { unique: true });
stateSchema.index({ isPublished: 1, type: 1, name: 1 });
stateSchema.index({ name: 'text', introduction: 'text', overview: 'text', capital: 'text' });

export default model('State', stateSchema);
