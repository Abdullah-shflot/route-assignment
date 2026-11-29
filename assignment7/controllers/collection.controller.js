const { getDB } = require('../config/db');

// 1. Explicit collection with a required, non-empty title.
exports.createBooks = async (req, res) => {
    await getDB().createCollection('books', {
        validator: { $jsonSchema: {
            bsonType: 'object', required: ['title'],
            properties: { title: { bsonType: 'string', minLength: 1, pattern: '\\S' } }
        } }
    });
    res.status(201).json({ ok: 1 });
};
// 2. MongoDB creates authors when the first document is inserted.
exports.createAuthors = async (req, res) => {
    const result = await getDB().collection('authors').insertOne(req.body);
    res.status(201).json(result);
};
// 3. Capped collection, 1 MB.
exports.createLogs = async (req, res) => {
    await getDB().createCollection('logs', { capped: true, size: 1024 * 1024 });
    res.status(201).json({ ok: 1 });
};
// 4. Index on title.
exports.createIndex = async (req, res) => {
    const index = await getDB().collection('books').createIndex({ title: 1 });
    res.json({ index });
};
