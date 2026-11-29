const mongoose = require('mongoose');
const User = require('../models/user.model');
// The assignment passes the logged-in user id in the query string.
module.exports = async (req, res, next) => {
    const id = req.query.userId || req.query.id;
    if (typeof id !== 'string' || !mongoose.isObjectIdOrHexString(id)) {
        return res.status(400).json({ message: 'A valid userId query parameter is required.' });
    }
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    req.currentUser = user;
    next();
};
