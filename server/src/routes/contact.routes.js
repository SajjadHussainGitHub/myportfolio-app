const express = require('express');

const ContactMessage = require('../models/contact-message.model');

const router = express.Router();

router.post('/', async (req, res) => {
  const { fullName, email, subject, message } = req.body;
  if (!fullName || !email || !subject || !message) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const saved = await ContactMessage.create({ fullName, email, subject, message });
  return res.status(201).json({ id: saved._id, message: 'Message submitted successfully' });
});

module.exports = router;
