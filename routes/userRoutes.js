const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  getProfile,
  updateUser,
  deleteUser,
} = require('../controller/userController');
const { verifyToken, requireRole } = require('../middleware/authMiddleware');

router.use(verifyToken);

router.get('/profile', getProfile);
router.get('/', requireRole('ADMIN'), getAllUsers);
router.get('/:id', requireRole('ADMIN'), getUserById);
router.put('/:id', updateUser);
router.delete('/:id', requireRole('ADMIN'), deleteUser);

module.exports = router;