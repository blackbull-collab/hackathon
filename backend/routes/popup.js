const express = require('express');
const router = express.Router();
const Popup = require('../models/popup');

router.get('/random', (req, res) => {
  const message = Popup.getRandomMessage();
  res.json({ message });
});

module.exports = router;