// routes/books.js
const express = require('express');
const router = express.Router();
const db = require('../db');

/**
 * @swagger
 * components:
 *   schemas:
 *     Book:
 *       type: object
 *       required:
 *         - title
 *         - author
 *         - year
 *       properties:
 *         id:
 *           type: integer
 *           description: Auto-generated ID
 *         title:
 *           type: string
 *         author:
 *           type: string
 *         year:
 *           type: integer
 *       example:
 *         id: 1
 *         title: Clean Code
 *         author: Robert C. Martin
 *         year: 2008
 */

/**
 * @swagger
 * /api/books:
 *   get:
 *     summary: Get all books
 *     tags: [Books]
 *     responses:
 *       200:
 *         description: List of all books
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Book'
 */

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

  /**
 * @swagger
 * /api/books:
 *   post:
 *     summary: Add a new book
 *     tags: [Books]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Book'
 *     responses:
 *       201:
 *         description: Book created successfully
 */

  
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
  