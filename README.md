# Make My Travel — Backend

A free, ready-to-run backend for a platform that lists cabs, hotels, and trip
bundles, with an auto-generated admin panel.

## What's inside

- **Cab & CabOwner** — cab details plus the owner who registered it
- **Hotel & HotelOwner** — hotel details including star category (2/3/4/5 star) plus the owner
- **TripBundle** — packages priced as `basic`, `average`, or `premium`
- **Booking** — links a customer to a cab, hotel, and/or trip bundle
- **Admin panel** at `/admin` — auto-generated CRUD screens for every table above (add/edit/delete cabs, owners, hotels, bundles) — no frontend code needed
- **REST API** at `/api/...` — for your public-facing website to read/write data

## 1. Prerequisites (all free)

- Node.js installed (v18+): https://nodejs.org
- A free MongoDB Atlas account: https://www.mongodb.com/cloud/atlas
  - Create a free M0 cluster
  - Add a database user (username/password)
  - Under Network Access, allow access from anywhere (0.0.0.0/0) for now
  - Get your connection string from "Connect > Drivers"

## 2. Setup

```bash
cd cab-hotel-trip-backend
npm install
cp .env.example .env
```

Open `.env` and paste in your MongoDB connection string, plus set an admin
email/password and a random session secret.

The `.env` in this project is already filled in with:
- `ADMIN_EMAIL=mharshvardhan20@gmail.com`
- A **bcrypt hash** of the password `Harsh@394` (the plain password is never
  stored anywhere — only its hash, which can't be reversed)
- A random session secret

You only need to paste in your own `MONGO_URI` before running.

## 3. Run it

```bash
npm run dev
```

You should see:
```
Server running on http://localhost:5000
Admin panel available at http://localhost:5000/admin
```

## 4. Use the admin panel

Go to `http://localhost:5000/admin`, log in with:
- Email: `mharshvardhan20@gmail.com`
- Password: `Harsh@394`

You'll see a styled dashboard (teal branding, rounded cards, custom login
card) where you can:

- Add cab owners, then add cabs and link them to an owner
- Add hotel owners, then add hotels with a star category (2_star, 3_star, 4_star, 5_star)
- Add trip bundles with a tier (basic, average, premium) and price
- View and manage bookings

## 5. Use the API (for your website frontend)

Examples:

```
GET  /api/cabs                     -> list all cabs
GET  /api/cabs?status=available    -> only available cabs
GET  /api/hotels?category=5_star   -> only 5-star hotels
GET  /api/trip-bundles?tier=premium -> only premium bundles
POST /api/bookings                 -> create a booking (send JSON body)
```

Every resource (cabs, cab-owners, hotels, hotel-owners, trip-bundles,
bookings) supports GET (list/single), POST, PUT, DELETE.

## 6. Deploy for free

- Push this project to a GitHub repo
- Create a free account on Render.com or Railway.app
- Connect your repo, set the same environment variables from `.env` in
  their dashboard, deploy
- Your live admin panel will be at `https://your-app-name.onrender.com/admin`

## Security features already built in

- **Hashed password** — your admin password is never stored in plain text,
  only as a bcrypt hash. Even if someone reads your `.env` file, they can't
  recover the password from the hash.
- **Rate-limited login** — only 10 login attempts allowed per IP every 15
  minutes, to block brute-force password guessing.
- **Helmet security headers** — sets standard HTTP headers that protect
  against common attacks (clickjacking, MIME sniffing, etc).
- **Secure session cookies** — cookies are `httpOnly` always, and marked
  `secure` (HTTPS-only) automatically once `NODE_ENV=production`.
- **`.env` is gitignored** — your credentials never get committed to GitHub
  by accident.

## Changing your admin password

```bash
node generateAdminHash.js "YourNewPassword"
```

Copy the printed hash into `ADMIN_PASSWORD_HASH` in your `.env`, restart the
server, and log in with the new password.

## Customizing the look further

The panel's color theme is set in `config/admin.js` under `branding.theme.colors`
(currently a teal palette). Extra styling (rounded cards, hover states, fonts)
lives in `public/custom.css` — edit either file and refresh to see changes.
To add your own logo, drop an image into `public/` and set
`branding.logo: '/your-logo.png'` in `config/admin.js`.

## Before deploying live

- Set `NODE_ENV=production` in your hosting provider's environment variables
- Make sure your site runs on HTTPS (Render/Railway provide this by default)
  so secure cookies work
- Never commit your `.env` file — only `.env.example`
- Consider changing the password again once the site is live, using the
  command above
