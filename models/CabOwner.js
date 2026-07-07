import mongoose from 'mongoose';

const cabOwnerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    licenseNumber: { type: String, required: true },
    address: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model('CabOwner', cabOwnerSchema);
