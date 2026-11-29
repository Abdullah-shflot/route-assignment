const router = require('express').Router();
const controller = require('../controllers/comments.controller');

router.post('/comments', controller.createComments);
router.patch('/comments/:commentId', controller.updateComment);
router.post('/comments/find-or-create', controller.findOrCreate);
router.get('/comments/search', controller.search);
router.get('/comments/newest/:postId', controller.newest);
router.get('/comments/details/:id', controller.details);

module.exports = router;
