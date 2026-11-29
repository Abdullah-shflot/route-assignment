const { ObjectId } = require('mongodb');
const { getDB } = require('../config/db');
// 7. Store book_id as ObjectId so the lookup can match books._id.
exports.addLog = async (req, res) => {
    const { book_id, action } = req.body;
    if (typeof book_id !== 'string' || !/^[a-f\d]{24}$/i.test(book_id) || !action) {
        return res.status(400).json({ message: 'A valid book_id and action are required.' });
    }
    const result = await getDB().collection('logs').insertOne({ book_id: new ObjectId(book_id), action });
    res.status(201).json(result);
};
