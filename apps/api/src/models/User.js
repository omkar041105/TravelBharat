import { model, Schema } from './shared.js';

const userSchema = new Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254, match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  passwordHash: { type: String, required: true, select: false, minlength: 20, maxlength: 255 },
  phone: { type: String, trim: true, maxlength: 32 },
  profileImage: { type: String, trim: true, maxlength: 2048 },
  role: { type: String, enum: ['user', 'mechanic', 'admin'], default: 'user', required: true },
  accountStatus: { type: String, enum: ['active', 'suspended', 'pending'], default: 'active', required: true },
}, { timestamps: true, strict: 'throw' });

userSchema.index({ email: 1 }, { unique: true });
userSchema.set('toJSON', { transform: (_document, result) => { delete result.passwordHash; return result; } });
userSchema.set('toObject', { transform: (_document, result) => { delete result.passwordHash; return result; } });

export default model('User', userSchema);
