import express from 'express';
import bcrypt from 'bcryptjs';

const router = express.Router();

// Simple in-memory session tracking for custom dashboard
const activeSessions = new Map();

function generateToken() {
  return Array.from({ length: 64 }, () =>
    Math.floor(Math.random() * 16).toString(16)
  ).join('');
}

// POST /api/admin/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    // Check email
    if (email !== process.env.ADMIN_EMAIL) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    // Check password against hash
    const isValid = await bcrypt.compare(password, process.env.ADMIN_PASSWORD_HASH);
    if (!isValid) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    // Generate session token
    const token = generateToken();
    activeSessions.set(token, { email, loginAt: new Date() });

    // Set session cookie
    res.cookie('admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 1000 * 60 * 60 * 4, // 4 hours
      sameSite: 'lax',
    });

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
