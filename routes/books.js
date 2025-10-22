// routes/books.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all books
router.get('/', (req, res) => {
    db.query('SELECT * FROM books', (err, results) => {
      if (err){
        return res.status(500).json({ error: err });
      } 
      res.json(results);
    });
  });

// Get book by ID
router.get('/:id', (req, res) => {
    const { id } = req.params;
    db.query('SELECT * FROM books WHERE id = ?', [id], (err, result) => {
      if (err) return res.status(500).json({ error: err });
      if (result.length === 0) return res.status(404).json({ message: 'Book not found' });
      res.json(result[0]);
    });
  });
  
  // Add new book
  router.post('/', (req, res) => {
    const { title, author, year } = req.body;
    db.query('INSERT INTO books (title, author, year) VALUES (?, ?, ?)', [title, author, year], (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.status(201).json({ id: result.insertId, title, author, year });
    });
  });
  
  // Update book
  router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { title, author, year } = req.body;
    db.query('UPDATE books SET title=?, author=?, year=? WHERE id=?', [title, author, year, id], (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Book updated successfully' });
    });
  });
  
  // Delete book
  router.delete('/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM books WHERE id=?', [id], (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Book deleted successfully' });
    });
  });
  
  module.exports = router;  
  