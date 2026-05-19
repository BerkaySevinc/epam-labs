const express = require('express');
const { authenticate } = require('../middleware/auth');
const db = require('../db/database');

const router = express.Router();

// GET /api/me — returns the logged-in user's profile
router.get('/me', authenticate, (req, res) => {
  const user = db.findUserById(req.user.id);

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const { password: _, ...safeUser } = user;
  res.json({ user: safeUser });
});

module.exports = router;
