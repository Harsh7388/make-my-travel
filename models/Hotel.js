import mongoose from 'mongoose';

const hotelSchema = new mongoose.Schema(
  {
    hotelName: { type: String, required: true },
    category: {
      type: String,
      enum: ['2_star', '3_star', '4_star', '5_star'],
      required: true,
    },
    city: { type: String, required: true },
    address: { type: String },
    pricePerNight: { type: Number, required: true },
    amenities: [{ type: String }],
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'HotelOwner', required: true },
  },
  { timestamps: true }
);

export default mongoose.model('Hotel', hotelSchema);
