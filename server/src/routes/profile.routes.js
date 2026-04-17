const express = require('express');

const Profile = require('../models/profile.model');
const { requireAdmin } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', async (_req, res) => {
  const profile = await Profile.findOne();
  if (!profile) {
    return res.status(404).json({ message: 'Profile not found' });
  }
  return res.json(profile);
});

router.put('/', requireAdmin, async (req, res) => {
  const existing = await Profile.findOne();
  const payload = req.body;

  if (!existing) {
    const created = await Profile.create(payload);
    return res.status(201).json(created);
  }

  Object.assign(existing, payload);
  await existing.save();
  return res.json(existing);
});

router.get('/messages', requireAdmin, async (_req, res) => {
  const ContactMessage = require('../models/contact-message.model');
  const messages = await ContactMessage.find().sort({ createdAt: -1 });
  return res.json(messages);
});

module.exports = router;
