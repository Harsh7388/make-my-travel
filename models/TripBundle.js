import mongoose from 'mongoose';

const tripBundleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    tier: {
      type: String,
      enum: ['basic', 'average', 'premium'],
      required: true,
    },
    price: { type: Number, required: true },
    durationDays: { type: Number, required: true },
    inclusions: [{ type: String }],
    description: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model('TripBundle', tripBundleSchema);
