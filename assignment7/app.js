const express = require('express');
const app = express();
app.use(express.json());
app.use('/collection', require('./routes/collection.routes'));
app.use('/books', require('./routes/book.routes'));
app.post('/logs', require('./controllers/log.controller').addLog);
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((error, req, res, next) => {
    const status = error.code === 48 ? 409 : 400;
    res.status(status).json({ message: error.message });
});
module.exports = app;
