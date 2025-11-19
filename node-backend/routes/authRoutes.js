const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/auth/login', authController.login);
router.post('/auth/forgot-password/request', authController.requestPasswordReset);
router.post('/auth/forgot-password/reset', authController.resetPassword);

module.exports = router;


