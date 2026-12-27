const express = require('express');
const router = express.Router();
const {
  getAllSeries,
  getSeriesById,
  createSeries,
  updateSeries,
  deleteSeries,
} = require('../controller/seriesController');
const { verifyToken, requireRole } = require('../middleware/authMiddleware');

router.get('/', getAllSeries);
router.get('/:id', getSeriesById);
router.post('/', verifyToken, requireRole('ADMIN'), createSeries);
router.put('/:id', verifyToken, requireRole('ADMIN'), updateSeries);
router.delete('/:id', verifyToken, requireRole('ADMIN'), deleteSeries);

module.exports = router;