const express = require('express');
const { getRegisterController, postRegisterController, getLoginController, postLoginController, getMeController, userLogout } = require('../controllers/auth.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

router.route('/register')
    .get(getRegisterController)
    .post(postRegisterController);

router.route('/login')
    .get(getLoginController)
    .post(postLoginController);

router.route('/me')
    .get(authMiddleware.authUser, getMeController);

router.route('/logout')
    .get(userLogout);

module.exports = router;