const router = require('express').Router();
const controller = require('../controllers/collection.controller');
router.post('/books', controller.createBooks);
router.post('/authors', controller.createAuthors);
router.post('/logs/capped', controller.createLogs);
router.post('/books/index', controller.createIndex);
module.exports = router;
