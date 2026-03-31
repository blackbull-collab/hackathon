const express = require('express');
const router = express.Router();
const Alarm = require('../models/alarm');

router.get('/', (req, res) => {
  Alarm.get((err, alarm) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else {
      res.json(alarm);
    }
  });
});

router.post('/set', (req, res) => {
  const { time } = req.body;
  if (!time) {
    return res.status(400).json({ error: 'Time is required' });
  }
  Alarm.set(time, (err, success) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else if (success) {
      res.json({ message: 'Alarm set successfully' });
    } else {
      res.status(404).json({ error: 'Alarm not found' });
    }
  });
});

router.post('/stop', (req, res) => {
  Alarm.stop((err, success) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
    } else if (success) {
      res.json({ message: 'Alarm stopped successfully' });
    } else {
      res.status(404).json({ error: 'Alarm not found' });
    }
  });
});

module.exports = router;