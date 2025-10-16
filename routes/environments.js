const express = require('express');
const router = express.Router();
const db = require('../db');

// Get environments
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM Environments');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create environment
router.post('/', async (req, res) => {
  try {
    const { env_name } = req.body;
    const created_by = req.userId;

    if (!env_name) return res.status(400).json({ message: 'env_name required' });

    const [result] = await db.execute(
      'INSERT INTO Environments (env_name, created_by) VALUES (?, ?)',
      [env_name, created_by]
    );

    res.status(201).json({ message: 'Environment created', env_id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
