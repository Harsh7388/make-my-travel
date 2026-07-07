import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import connectDB from './config/db.js';
import { admin, adminRouter } from './config/admin.js';
import cookieParser from 'cookie-parser';
import adminAuthRoutes from './routes/adminAuth.js';

import cabRoutes from './routes/cabs.js';
import cabOwnerRoutes from './routes/cabOwners.js';
import hotelRoutes from './routes/hotels.js';
import hotelOwnerRoutes from './routes/hotelOwners.js';
import tripBundleRoutes from './routes/tripBundles.js';
import bookingRoutes from './routes/bookings.js';

const app = express();

// Connect to database
connectDB();

// Middleware
app.set('trust proxy', 1); // needed for secure cookies when deployed behind Render/Railway's proxy

// Helmet's default Content-Security-Policy blocks the inline script AdminJS
// uses to bootstrap its React frontend, which breaks the admin panel's
// rendering entirely (shows up as a blank/unstyled page). We keep all of
// Helmet's other protections and only turn off CSP.
app.use(helmet({ contentSecurityPolicy: false }));

app.use(cors());
app.use(express.json());
app.use(cookieParser());
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, 'public'))); // serves HTML, CSS files

// Rate-limit login attempts to block brute-force attacks on the admin panel
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // 10 attempts per IP per window
  message: { error: 'Too many login attempts. Please try again in 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/admin/login', loginLimiter);

// Custom Admin Auth API
app.use('/api/admin', adminAuthRoutes);

// Admin panel (visit /admin after starting the server)
// app.use(admin.options.rootPath, adminRouter); // Disabled AdminJS
app.get('/admin', (req, res) => res.redirect('/admin-login.html'));

// API routes
app.use('/api/cabs', cabRoutes);
app.use('/api/cab-owners', cabOwnerRoutes);
app.use('/api/hotels', hotelRoutes);
app.use('/api/hotel-owners', hotelOwnerRoutes);
app.use('/api/trip-bundles', tripBundleRoutes);
app.use('/api/bookings', bookingRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Make My Travel backend is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Admin panel available at http://localhost:${PORT}/admin`);
});
