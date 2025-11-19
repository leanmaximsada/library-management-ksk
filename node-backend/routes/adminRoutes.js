const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticate } = require('../middleware/authMiddleware');

router.get('/admins', authenticate, adminController.getAdmins);
router.post('/admins', authenticate, adminController.createAdmin);
router.put('/admins/:id', authenticate, adminController.updateAdmin);
router.delete('/admins/:id', authenticate, adminController.deleteAdmin);

module.exports = router;


