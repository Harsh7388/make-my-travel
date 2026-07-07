import mongoose from 'mongoose';

const hotelOwnerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    gstNumber: { type: String },
    address: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model('HotelOwner', hotelOwnerSchema);
