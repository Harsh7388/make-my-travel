import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true },
    customerPhone: { type: String, required: true },
    cab: { type: mongoose.Schema.Types.ObjectId, ref: 'Cab' },
    hotel: { type: mongoose.Schema.Types.ObjectId, ref: 'Hotel' },
    tripBundle: { type: mongoose.Schema.Types.ObjectId, ref: 'TripBundle' },
    bookingDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'pending',
    },
    totalAmount: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('Booking', bookingSchema);
