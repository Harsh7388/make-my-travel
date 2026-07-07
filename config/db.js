import dns from 'dns';
import mongoose from 'mongoose';

// Some ISPs / networks fail to resolve the special SRV DNS record that
// mongodb+srv:// connection strings rely on (this is what caused the
// "querySrv ECONNREFUSED" error). Forcing Node to use Google's public DNS
// resolvers for this process fixes it without any Windows network changes.
dns.setServers(['8.8.8.8', '8.8.4.4']);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    console.error('Continuing without DB connection...');
  }
};

export default connectDB;

