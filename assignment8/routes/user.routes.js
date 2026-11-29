const router = require('express').Router();
const controller = require('../controllers/user.controller');
const currentUser = require('../middleware/current-user');
router.post('/signup', controller.signup);
router.post('/login', controller.login);
router.patch('/:id', currentUser, controller.updateUser);
router.delete('/', currentUser, controller.deleteUser);
router.get('/', currentUser, controller.getUser);
module.exports = router;
