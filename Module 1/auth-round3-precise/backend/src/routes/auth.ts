import { Router } from 'express';
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import pool from '../db';
import { sendPasswordResetEmail } from '../utils/email';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';
const RESET_TOKEN_EXPIRY_MINUTES = 30;

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password: string) {
  return /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);
}

function signToken(userId: number, email: string) {
  return jwt.sign({ userId, email }, JWT_SECRET, { expiresIn: '8h' });
}

router.post('/register', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({ message: 'Enter a valid email address.' });
  }

  if (!validatePassword(password)) {
    return res.status(400).json({
      message: 'Password must be at least 8 characters long and include one uppercase letter and one number.',
    });
  }

  const existingUser = await pool.query('SELECT id FROM users WHERE email = $1', [email.toLowerCase()]);
  if (existingUser.rowCount > 0) {
    return res.status(409).json({ message: 'Email already registered.' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const insertResult = await pool.query(
    'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email',
    [email.toLowerCase(), passwordHash]
  );

  const user = insertResult.rows[0];
  const token = signToken(user.id, user.email);

  return res.status(201).json({ token, user: { id: user.id, email: user.email } });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const userResult = await pool.query('SELECT id, email, password_hash FROM users WHERE email = $1', [email.toLowerCase()]);
  if (userResult.rowCount === 0) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const user = userResult.rows[0];
  const isMatch = await bcrypt.compare(password, user.password_hash);
  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }

  const token = signToken(user.id, user.email);
  return res.json({ token, user: { id: user.id, email: user.email } });
});

router.post('/password-reset/request', async (req, res) => {
  const { email } = req.body;

  if (!email || !validateEmail(email)) {
    return res.status(400).json({ message: 'Enter a valid email address.' });
  }

  const userResult = await pool.query('SELECT id FROM users WHERE email = $1', [email.toLowerCase()]);
  if (userResult.rowCount === 0) {
    // Do not reveal if email exists.
    return res.status(200).json({ message: 'If your email is registered, a reset link has been sent.' });
  }

  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + RESET_TOKEN_EXPIRY_MINUTES * 60000);

  await pool.query(
    'UPDATE users SET reset_token = $1, reset_token_expires = $2 WHERE email = $3',
    [token, expiresAt, email.toLowerCase()]
  );

  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
  const resetUrl = `${frontendUrl}/reset-password?token=${token}`;
  await sendPasswordResetEmail(email, resetUrl);

  return res.status(200).json({ message: 'If your email is registered, a reset link has been sent.' });
});

router.post('/password-reset/confirm', async (req, res) => {
  const { token, password } = req.body;

  if (!token || !password) {
    return res.status(400).json({ message: 'Token and password are required.' });
  }

  if (!validatePassword(password)) {
    return res.status(400).json({
      message: 'Password must be at least 8 characters long and include one uppercase letter and one number.',
    });
  }

  const userResult = await pool.query(
    'SELECT id, email, reset_token_expires FROM users WHERE reset_token = $1',
    [token]
  );

  if (userResult.rowCount === 0) {
    return res.status(400).json({ message: 'Reset link is invalid or expired.' });
  }

  const user = userResult.rows[0];
  if (!user.reset_token_expires || new Date(user.reset_token_expires) < new Date()) {
    return res.status(400).json({ message: 'Reset link is invalid or expired.' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await pool.query(
    'UPDATE users SET password_hash = $1, reset_token = NULL, reset_token_expires = NULL WHERE id = $2',
    [passwordHash, user.id]
  );

  return res.json({ message: 'Password updated successfully.' });
});

export default router;
