import express from 'express';
import bcrypt from 'bcryptjs';

const router = express.Router();

// Hardcoded fallback credentials (used if env vars are missing/wrong on Railway)
// Email: maharshvardhan20@gmail.com  |  Password: Harsh@123
const FALLBACK_EMAIL = 'maharshvardhan20@gmail.com';
const FALLBACK_HASH  = '$2a$10$gVuaKAff3hHmwbjmUyvrBuv5a4j.tEYSHv9UBXqt6M0ICaBOEoJj6';

// Simple in-memory session tracking for custom dashboard
const activeSessions = new Map();

function generateToken() {
  return Array.from({ length: 64 }, () =>
    Math.floor(Math.random() * 16).toString(16)
  ).join('');
}

// GET /api/admin/debug — check what env vars Railway loaded (safe, no secrets exposed)
router.get('/debug', (req, res) => {
  const envEmail = process.env.ADMIN_EMAIL || '(not set)';
  const envHash  = process.env.ADMIN_PASSWORD_HASH ? '(set, length=' + process.env.ADMIN_PASSWORD_HASH.length + ')' : '(not set)';
  return res.json({
    ADMIN_EMAIL:         envEmail,
    ADMIN_PASSWORD_HASH: envHash,
    NODE_ENV:            process.env.NODE_ENV || '(not set)',
    usingFallback:       !process.env.ADMIN_EMAIL,
  });
});

// POST /api/admin/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    // Use env vars if set, otherwise fall back to hardcoded values
    const expectedEmail = process.env.ADMIN_EMAIL || FALLBACK_EMAIL;
    const expectedHash  = process.env.ADMIN_PASSWORD_HASH || FALLBACK_HASH;

    console.log(`[Admin Login] attempt: email="${email}" | expected="${expectedEmail}"`);

    // Check email (trim both sides to avoid whitespace issues)
    if (email.trim().toLowerCase() !== expectedEmail.trim().toLowerCase()) {
      console.log('[Admin Login] FAILED — email mismatch');
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    // Check password against hash
    const isValid = await bcrypt.compare(password, expectedHash);
    console.log(`[Admin Login] bcrypt result: ${isValid}`);
    if (!isValid) {
      console.log('[Admin Login] FAILED — password mismatch');
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    // Generate session token
    const token = generateToken();
    activeSessions.set(token, { email: email.trim().toLowerCase(), loginAt: new Date() });

    // Set session cookie
    res.cookie('admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 1000 * 60 * 60 * 4, // 4 hours
      sameSite: 'lax',
    });

    console.log('[Admin Login] SUCCESS');
    return res.json({ success: true, message: 'Login successful.' });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// GET /api/admin/check  — verify if admin is logged in
router.get('/check', (req, res) => {
  const token = req.cookies?.admin_token;
  if (!token || !activeSessions.has(token)) {
    return res.status(401).json({ success: false, message: 'Not authenticated.' });
  }
  return res.json({ success: true, admin: activeSessions.get(token) });
});

// POST /api/admin/logout
router.post('/logout', (req, res) => {
  const token = req.cookies?.admin_token;
  if (token) {
    activeSessions.delete(token);
  }
  res.clearCookie('admin_token');
  return res.json({ success: true, message: 'Logged out.' });
});

export default router;
