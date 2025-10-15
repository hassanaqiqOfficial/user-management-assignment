const express = require('express');
const router = express.Router();
let users = require('../data/users');

// Get all users
router.get('/', (req, res) => {
  res.json(users);
});

// Create a new user
router.post('/', (req, res) => {
  const newUser = { id: users.length + 1, ...req.body };
  users.push(newUser);
  res.status(201).json(newUser);
});

// Update a user
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const updatedUser = req.body;
  users = users.map(user => (user.id === parseInt(id) ? { ...user, ...updatedUser } : user));
  res.json(users.find(user => user.id === parseInt(id)));
});

// Delete a user
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  users = users.filter(user => user.id !== parseInt(id));
  res.status(204).send();
});

module.exports = router;
