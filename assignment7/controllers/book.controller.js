const { getDB } = require('../config/db');
const books = () => getDB().collection('books');

// 5. Insert one book.
exports.addBook = async (req, res) => {
    const result = await books().insertOne(req.body);
    res.status(201).json(result);
};
// 6. Insert at least three books.
exports.addBooks = async (req, res) => {
    if (!Array.isArray(req.body) || req.body.length < 3) {
        return res.status(400).json({ message: 'Add at least three books.' });
    }
    const result = await books().insertMany(req.body);
    res.status(201).json(result);
};
// 8. Update Future.
exports.updateFuture = async (req, res) => {
    res.json(await books().updateOne({ title: 'Future' }, { $set: { year: 2022 } }));
};
// 9. Find by title.
exports.byTitle = async (req, res) => {
    if (!req.query.title) return res.status(400).json({ message: 'title is required' });
    const book = await books().findOne({ title: req.query.title });
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
};
// 10. Find by year range.
exports.byYear = async (req, res) => {
    const from = Number(req.query.from), to = Number(req.query.to);
    if (!Number.isInteger(from) || !Number.isInteger(to) || from > to) {
        return res.status(400).json({ message: 'Enter a valid year range.' });
    }
    res.json(await books().find({ year: { $gte: from, $lte: to } }).toArray());
};
// 11. Match a genre inside an array.
exports.byGenre = async (req, res) => {
    if (!req.query.genre) return res.status(400).json({ message: 'genre is required' });
    res.json(await books().find({ genres: req.query.genre }).toArray());
};
// 12. Skip two and get the next three.
exports.skipLimit = async (req, res) => {
    res.json(await books().find().sort({ year: -1, _id: 1 }).skip(2).limit(3).toArray());
};
// 13. Only the BSON integer type.
exports.integerYears = async (req, res) => {
    res.json(await books().find({ year: { $type: 'int' } }).toArray());
};
// 14. Neither Horror nor Science Fiction.
exports.excludeGenres = async (req, res) => {
    res.json(await books().find({ genres: { $nin: ['Horror', 'Science Fiction'] } }).toArray());
};
// 15. The sheet has a method typo; use DELETE for deleting books.
exports.deleteBeforeYear = async (req, res) => {
    const year = Number(req.query.year);
    if (!Number.isInteger(year)) return res.status(400).json({ message: 'Enter a valid year.' });
    res.json(await books().deleteMany({ year: { $lt: year } }));
};
// 16. Match and sort.
exports.aggregate1 = async (req, res) => {
    res.json(await books().aggregate([
        { $match: { year: { $gt: 2000 } } }, { $sort: { year: -1 } }
    ]).toArray());
};
// 17. Select title, author and year only.
exports.aggregate2 = async (req, res) => {
    res.json(await books().aggregate([
        { $match: { year: { $gt: 2000 } } },
        { $project: { _id: 0, title: 1, author: 1, year: 1 } }
    ]).toArray());
};
// 18. One document for each genre.
exports.aggregate3 = async (req, res) => {
    res.json(await books().aggregate([
        { $unwind: '$genres' }, { $project: { _id: 0, title: 1, genres: 1 } }
    ]).toArray());
};
// 19. Join each log with its book.
exports.aggregate4 = async (req, res) => {
    res.json(await getDB().collection('logs').aggregate([
        { $lookup: { from: 'books', localField: 'book_id', foreignField: '_id', as: 'book_details' } },
        { $unwind: '$book_details' },
        { $project: { _id: 0, action: 1, 'book_details.title': 1, 'book_details.author': 1, 'book_details.year': 1 } }
    ]).toArray());
};
