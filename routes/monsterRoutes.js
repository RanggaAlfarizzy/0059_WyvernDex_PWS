const express = require('express');
const router = express.Router();
const {
  getAllMonsters,
  getMonsterById,
  createMonster,
  updateMonster,
  deleteMonster,
} = require('../controller/monsterController');
const { verifyToken, requireRole } = require('../middleware/authMiddleware');

router.get('/', getAllMonsters);
router.get('/:id', getMonsterById);
router.post('/', verifyToken, requireRole('ADMIN'), createMonster);
router.put('/:id', verifyToken, requireRole('ADMIN'), updateMonster);
router.delete('/:id', verifyToken, requireRole('ADMIN'), deleteMonster);

module.exports = router;