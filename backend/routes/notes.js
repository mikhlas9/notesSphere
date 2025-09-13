// routes/notes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {listNotes, createNote, getNote, updateNote, deleteNote} = require('../controllers/notesController');

router.use(auth); // all note endpoints require auth

router.get('/', listNotes);
router.post('/', createNote);
router.get('/:id', getNote);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);

module.exports = router;
