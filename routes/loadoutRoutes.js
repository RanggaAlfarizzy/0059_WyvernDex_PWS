const express = require('express');
const router = express.Router();
const {
  getAllLoadouts,
  getLoadoutById,
  createLoadout,
  updateLoadout,
  deleteLoadout,
} = require('../controller/loadoutController');
const { verifyToken } = require('../middleware/authMiddleware');

router.use(verifyToken);

router.get('/', getAllLoadouts);
router.get('/:id', getLoadoutById);
router.post('/', createLoadout);
router.put('/:id', updateLoadout);
router.delete('/:id', deleteLoadout);

module.exports = router;