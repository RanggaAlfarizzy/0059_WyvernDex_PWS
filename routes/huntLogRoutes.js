const express = require('express');
const router = express.Router();
const {
  getAllHuntLogs,
  getHuntLogById,
  createHuntLog,
  updateHuntLog,
  deleteHuntLog,
} = require('../controller/huntLogController');
const { verifyToken } = require('../middleware/authMiddleware');

router.use(verifyToken);

router.get('/', getAllHuntLogs);
router.get('/:id', getHuntLogById);
router.post('/', createHuntLog);
router.put('/:id', updateHuntLog);
router.delete('/:id', deleteHuntLog);

module.exports = router;