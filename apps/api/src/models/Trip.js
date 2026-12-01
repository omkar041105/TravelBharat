import { model, Schema } from './shared.js';

const tripSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
  destinations: [{
    destinationId: { type: Schema.Types.ObjectId, ref: 'Destination', required: true },
    order: { type: Number, min: 0, required: true },
    notes: { type: String, trim: true, maxlength: 500 },
  }],
  startDate: { type: Date },
  endDate: { type: Date },
  itinerary: [{
    date: { type: Date, required: true },
    activities: [{
      destinationId: { type: Schema.Types.ObjectId, ref: 'Destination' },
      title: { type: String, required: true, trim: true, maxlength: 160 },
      notes: { type: String, trim: true, maxlength: 500 },
    }],
  }],
  estimatedBudget: { type: Number, min: 0, max: 100000000 },
  status: { type: String, enum: ['draft', 'planned', 'completed', 'cancelled'], default: 'draft', required: true },
}, { timestamps: true, strict: 'throw' });

tripSchema.index({ userId: 1, updatedAt: -1 });
tripSchema.pre('validate', function validateTripDates() {
  if (this.startDate && this.endDate && this.endDate < this.startDate) this.invalidate('endDate', 'End date must be on or after the start date.');
});

export default model('Trip', tripSchema);
