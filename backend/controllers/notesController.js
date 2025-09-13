// controllers/notesController.js
const Note = require('../models/Note');
const Tenant = require('../models/Tenant');

const listNotes = async (req, res, next) => {
  try {
    const notes = await Note.find({ tenantId: req.user.tenantId }).sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) { next(err); }
};

const createNote = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    const tenant = await Tenant.findById(req.user.tenantId);
    if (!tenant) return res.status(400).json({ message: 'Tenant not found' });

    if (tenant.plan === 'free') {
      const count = await Note.countDocuments({ tenantId: tenant._id });
      if (count >= 3) {
        return res.status(403).json({ message: 'Free plan limit reached (3 notes). Upgrade to Pro.', upgradeRequired: true });
      }
    }

    const note = await Note.create({
      title,
      content,
      tenantId: req.user.tenantId,
      createdBy: req.user.id
    });

    res.status(201).json(note);
  } catch (err) { next(err); }
};

const getNote = async (req, res, next) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, tenantId: req.user.tenantId });
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json(note);
  } catch (err) { next(err); }
};

const updateNote = async (req, res, next) => {
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, tenantId: req.user.tenantId },
      { title: req.body.title, content: req.body.content },
      { new: true }
    );
    if (!note) return res.status(404).json({ message: 'Note not found or no permission' });
    res.json(note);
  } catch (err) { next(err); }
};

const deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, tenantId: req.user.tenantId });
    if (!note) return res.status(404).json({ message: 'Note not found or no permission' });
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};

module.exports = {listNotes, createNote, getNote, updateNote, deleteNote};