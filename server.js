require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

// CORS for production (Step 8)
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));

// FIX 1: parse JSON bodies
app.use(express.json());

app.post('/api/tasks', (req, res) => {
  const newTask = { id: 1, title: req.body.title, done: false };
  res.status(201).json(newTask);
});

app.get('/api/tasks/:id', (req, res, next) => {
  // FIX 3: try/catch with next(err)
  try {
    // FIX 2: use params, not query
    const taskId = req.params.id;

    if (taskId === '1') {
      res.status(200).json({ id: 1, title: "Write tests", done: false });
    } else {
      throw new Error("Task not found");
    }
  } catch (err) {
    next(err);
  }
});

// Global error handler (must be after all routes)
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

module.exports = app;