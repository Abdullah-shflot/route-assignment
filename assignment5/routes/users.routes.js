const router = require('express').Router();
const controller = require('../controllers/users.controller');

router.post('/users/signup', controller.signup);
router.put('/users/:id', controller.createOrUpdate);
router.get('/users/by-email', controller.byEmail);
router.get('/user/:id', controller.byId);

module.exports = router;
