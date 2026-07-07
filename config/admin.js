import AdminJS from 'adminjs';
import { buildAuthenticatedRouter } from '@adminjs/express';
import { Database, Resource } from '@adminjs/mongoose';
import bcrypt from 'bcryptjs';

import CabOwner from '../models/CabOwner.js';
import Cab from '../models/Cab.js';
import HotelOwner from '../models/HotelOwner.js';
import Hotel from '../models/Hotel.js';
import TripBundle from '../models/TripBundle.js';
import Booking from '../models/Booking.js';

AdminJS.registerAdapter({ Database, Resource });

const admin = new AdminJS({
  resources: [
    { resource: CabOwner, options: { navigation: { name: 'Cabs', icon: 'User' } } },
    { resource: Cab, options: { navigation: { name: 'Cabs', icon: 'Car' } } },
    { resource: HotelOwner, options: { navigation: { name: 'Hotels', icon: 'User' } } },
    { resource: Hotel, options: { navigation: { name: 'Hotels', icon: 'Home' } } },
    { resource: TripBundle, options: { navigation: { name: 'Trip bundles', icon: 'Package' } } },
    { resource: Booking, options: { navigation: { name: 'Bookings', icon: 'Calendar' } } },
  ],
  rootPath: '/admin',
  loginPath: '/admin/login',
  logoutPath: '/admin/logout',

  branding: {
    companyName: 'Make My Travel Admin',
    softwareBrothers: false,
    logo: false,
    favicon: '/favicon.ico',
    theme: {
      colors: {
        primary100: '#0F6E56',
        primary80: '#1D9E75',
        primary60: '#5DCAA5',
        primary40: '#9FE1CB',
        primary20: '#E1F5EE',
        love: '#D85A30',
        filterBg: '#0F6E56',
      },
    },
  },

  assets: {
    styles: ['/custom.css'],
  },
});

const adminRouter = buildAuthenticatedRouter(
  admin,
  {
    authenticate: async (email, password) => {
      if (email !== process.env.ADMIN_EMAIL) return null;

      const isValid = await bcrypt.compare(password, process.env.ADMIN_PASSWORD_HASH);
      if (!isValid) return null;

      return { email };
    },
    cookieName: 'adminjs',
    cookiePassword: process.env.SESSION_SECRET,
  },
  null,
  {
    resave: false,
    saveUninitialized: false,
    secret: process.env.SESSION_SECRET,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 1000 * 60 * 60 * 4,
    },
    name: 'adminjs.sid',
  }
);

export { admin, adminRouter };
