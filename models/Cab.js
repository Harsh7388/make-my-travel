import mongoose from 'mongoose';

const cabSchema = new mongoose.Schema(
  {
    numberPlate: { type: String, required: true, unique: true },
    cabType: {
      type: String,
      enum: ['hatchback', 'sedan', 'suv', 'tempo_traveller', 'luxury'],
      required: true,
    },
    seatingCapacity: { type: Number, required: true },
    pricePerKm: { type: Number, required: true },
    status: {
      type: String,
      enum: ['available', 'on_trip', 'maintenance', 'inactive'],
      default: 'available',
    },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'CabOwner', required: true },
  },
  { timestamps: true }
);

export default mongoose.model('Cab', cabSchema);
