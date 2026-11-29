const router = require('express').Router();
const controller = require('../controllers/posts.controller');

router.post('/posts', controller.createPost);
router.delete('/posts/:postId', controller.deletePost);
router.get('/posts/details', controller.details);
router.get('/posts/comment-count', controller.commentCount);

module.exports = router;
