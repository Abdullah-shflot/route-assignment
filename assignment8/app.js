const express = require('express');
const app = express();
app.use(express.json());
app.use('/users', require('./routes/user.routes'));
app.use('/notes', require('./routes/note.routes'));
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((error, req, res, next) => {
    if (error.code === 11000) return res.status(409).json({ message: 'Email already exists' });
    res.status(400).json({ message: error.message });
});
module.exports = app;
