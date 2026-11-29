const mongoose = require('mongoose');
const noteSchema = new mongoose.Schema({
    title: {
        type: String, required: true, trim: true,
        validate: {
            validator: value => value !== value.toUpperCase(),
            message: 'Title must not be entirely uppercase.'
        }
    },
    content: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true, versionKey: false });
module.exports = mongoose.model('Note', noteSchema);
