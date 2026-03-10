const express = require('express');
const router = express.Router();
const validateRequest = require('../../middleware/validateRequest');
const { registerValidation, loginValidation } = require('./auth.validation');
const { register, login, logout, getMe } = require('./auth.controller');
const protect = require('../../middleware/authMiddleware');

router.post('/register', validateRequest(registerValidation), register);
router.post('/login', validateRequest(loginValidation), login);
router.post('/logout', logout);
router.get('/me', protect, getMe);

module.exports = router;
