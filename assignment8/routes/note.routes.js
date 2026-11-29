const router = require('express').Router();
const controller = require('../controllers/note.controller');
router.use(require('../middleware/current-user'));
// Fixed paths go before /:id.
router.post('/', controller.createNote);
router.patch('/all', controller.updateAll);
router.get('/paginate-sort', controller.paginate);
router.get('/note-by-content', controller.byContent);
router.get('/note-with-user', controller.withUser);
router.get('/aggregate', controller.aggregate);
router.delete('/', controller.deleteAll);
router.put('/replace/:noteId', controller.replaceNote);
router.patch('/:noteId', controller.updateNote);
router.delete('/:noteId', controller.deleteNote);
router.get('/:id', controller.getNote);
module.exports = router;
