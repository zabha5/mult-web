const express = require('express');
const User = require('../models/User');
const Video = require('../models/Video'); // Create similar schema for Video: { url: String, assignedTo: [User IDs] }
const router = express.Router();

// Middleware to verify JWT
const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization');
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) { res.status(401).json({ error: 'Invalid token' }); }
};

router.post('/watch', authMiddleware, async (req, res) => {
  const { videoId } = req.body;
  const user = await User.findById(req.user.id);
  if (user.videosWatchedToday >= 10) return res.status(400).json({ error: 'Daily limit reached' });
  // Assume timer validation done on frontend; reward here
  user.balance += 100; // +100 RWF per video
  user.videosWatchedToday += 1;
  await user.save();
  res.json({ message: 'Reward added' });
});

module.exports = router;