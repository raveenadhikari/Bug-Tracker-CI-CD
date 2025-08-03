// server/index.js
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// In-memory bug store
let bugs = [];

app.get('/bugs', (req, res) => {
  res.json(bugs);
});

app.post('/bugs', (req, res) => {
  const bug = { id: Date.now(), ...req.body, status: 'open' };
  bugs.push(bug);
  res.status(201).json(bug);
});

app.patch('/bugs/:id', (req, res) => {
  const id = parseInt(req.params.id);
  bugs = bugs.map(bug =>
    bug.id === id ? { ...bug, status: req.body.status || bug.status } : bug
  );
  res.json({ message: 'Updated' });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
