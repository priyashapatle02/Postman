const express = require('express');
const router = express.Router();
const db = require('../db');


router.get('/', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM Collections');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST create collection (protected) — created_by comes from token
router.post('/', async (req, res) => {
  try {
    const { collection_name, description, workspace_id } = req.body;
    const created_by = req.userId; // set by verifyToken

    if (!collection_name || !workspace_id) return res.status(400).json({ message: 'collection_name and workspace_id required' });

    // validate workspace exists
    const [ws] = await db.execute('SELECT workspace_id FROM Workspaces WHERE workspace_id = ?', [workspace_id]);
    if (ws.length === 0) return res.status(400).json({ message: 'Invalid workspace_id' });

    const [result] = await db.execute(
      'INSERT INTO Collections (collection_name, description, workspace_id, created_by) VALUES (?, ?, ?, ?)',
      [collection_name, description || null, workspace_id, created_by]
    );

    res.status(201).json({ message: 'Collection created', collection_id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
