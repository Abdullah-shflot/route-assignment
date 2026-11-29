const express = require('express');
const app = express();
app.use(express.json());
app.use(require('./routes/users.routes'));
app.use(require('./routes/posts.routes'));
app.use(require('./routes/comments.routes'));
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((error, req, res, next) => res.status(400).json({ message: error.message }));
module.exports = app;
