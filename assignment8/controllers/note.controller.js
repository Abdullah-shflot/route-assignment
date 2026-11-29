const mongoose = require('mongoose');
const Note = require('../models/note.model');

async function ownedNote(req, res, id) {
    if (!mongoose.isObjectIdOrHexString(id)) {
        res.status(400).json({ message: 'Invalid note id' }); return null;
    }
    const note = await Note.findById(id);
    if (!note) { res.status(404).json({ message: 'Note not found' }); return null; }
    if (!note.userId.equals(req.currentUser._id)) {
        res.status(403).json({ message: 'You are not the owner' }); return null;
    }
    return note;
}
// B1. Create one note.
exports.createNote = async (req, res) => {
    const { title, content } = req.body;
    const note = await Note.create({ title, content, userId: req.currentUser._id });
    res.status(201).json({ message: 'Note created', note });
};
// B2. Update one note.
exports.updateNote = async (req, res) => {
    const note = await ownedNote(req, res, req.params.noteId);
    if (!note) return;
    for (const key of ['title', 'content']) if (req.body[key] !== undefined) note[key] = req.body[key];
    await note.save();
    res.json({ message: 'Updated', note });
};
// B3. Replace the document, while keeping its owner and original creation date.
exports.replaceNote = async (req, res) => {
    const note = await ownedNote(req, res, req.params.noteId);
    if (!note) return;
    const replacement = {
        title: req.body.title, content: req.body.content, userId: req.currentUser._id,
        createdAt: note.createdAt
    };
    const updated = await Note.findOneAndReplace({ _id: note._id, userId: req.currentUser._id }, replacement, {
        new: true, runValidators: true
    });
    res.json({ message: 'Updated', note: updated });
};
// B4. Update the title for all of this user's notes.
exports.updateAll = async (req, res) => {
    if (typeof req.body.title !== 'string' || !req.body.title.trim()) {
        return res.status(400).json({ message: 'Title is required' });
    }
    const result = await Note.updateMany({ userId: req.currentUser._id }, { $set: { title: req.body.title } }, { runValidators: true });
    if (!result.matchedCount) return res.status(404).json({ message: 'No notes found' });
    res.json({ message: 'All notes updated', modifiedCount: result.modifiedCount });
};
// B6. Delete one note and return it.
exports.deleteNote = async (req, res) => {
    const note = await ownedNote(req, res, req.params.noteId);
    if (!note) return;
    const deleted = await Note.findOneAndDelete({ _id: note._id, userId: req.currentUser._id });
    res.json({ message: 'Deleted', note: deleted });
};
// B7. Pagination and newest first.
exports.paginate = async (req, res) => {
    const page = Number(req.query.page || 1), limit = Number(req.query.limit || 10);
    if (!Number.isSafeInteger(page) || !Number.isSafeInteger(limit) || page < 1 || limit < 1) {
        return res.status(400).json({ message: 'page and limit must be positive integers' });
    }
    const notes = await Note.find({ userId: req.currentUser._id })
        .sort({ createdAt: -1, _id: -1 }).skip((page - 1) * limit).limit(limit);
    res.json(notes);
};
// B8. Get by id.
exports.getNote = async (req, res) => {
    const note = await ownedNote(req, res, req.params.id);
    if (note) res.json(note);
};
// B9. Find by content.
exports.byContent = async (req, res) => {
    if (typeof req.query.content !== 'string') return res.status(400).json({ message: 'content is required' });
    const note = await Note.findOne({ userId: req.currentUser._id, content: req.query.content });
    if (!note) return res.status(404).json({ message: 'No note found' });
    res.json(note);
};
// B10. Populate email only.
exports.withUser = async (req, res) => {
    res.json(await Note.find({ userId: req.currentUser._id })
        .select('title userId createdAt -_id').populate({ path: 'userId', select: 'email -_id' }));
};
// B11. Aggregate with user data and optional title search.
exports.aggregate = async (req, res) => {
    const match = { userId: req.currentUser._id };
    if (typeof req.query.title === 'string' && req.query.title) {
        const special = '.*+?^${}()|[]' + String.fromCharCode(92);
        const title = [...req.query.title].map(char => special.includes(char) ? String.fromCharCode(92) + char : char).join('');
        match.title = { $regex: title, $options: 'i' };
    }
    res.json(await Note.aggregate([
        { $match: match },
        { $lookup: { from: 'users', localField: 'userId', foreignField: '_id', as: 'user' } },
        { $unwind: '$user' },
        { $project: { title: 1, content: 1, userId: 1, createdAt: 1, updatedAt: 1, 'user.name': 1, 'user.email': 1 } }
    ]));
};
// B12. Delete all notes for the current user.
exports.deleteAll = async (req, res) => {
    const result = await Note.deleteMany({ userId: req.currentUser._id });
    res.json({ message: 'Deleted', deletedCount: result.deletedCount });
};
