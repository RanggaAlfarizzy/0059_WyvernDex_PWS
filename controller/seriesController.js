const { Op } = require('sequelize');
const { GameSeries, Monster } = require('../models');

const getAllSeries = async (req, res) => {
  try {
    const { search } = req.query;
    const whereClause = search
      ? {
          [Op.or]: [
            { title: { [Op.iLike]: `%${search}%` } },
            { description: { [Op.iLike]: `%${search}%` } },
          ],
        }
      : {};

    const data = await GameSeries.findAll({
      where: whereClause,
      order: [['release_year', 'ASC']],
    });

    return res.status(200).json({ message: 'Berhasil mengambil data game series.', data });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil data game series.', error: error.message });
  }
};

const getSeriesById = async (req, res) => {
  try {
    const series = await GameSeries.findByPk(req.params.id, {
      include: [{ model: Monster, as: 'monsters' }],
    });

    if (!series) {
      return res.status(404).json({ message: 'Game series tidak ditemukan.' });
    }

    return res.status(200).json({ message: 'Berhasil mengambil detail game series.', data: series });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil detail game series.', error: error.message });
  }
};

const createSeries = async (req, res) => {
  try {
    const { title, release_year, description } = req.body;
    if (!title) {
      return res.status(400).json({ message: 'Judul game series wajib diisi.' });
    }

    const newSeries = await GameSeries.create({ title, release_year, description });
    return res.status(201).json({ message: 'Game series berhasil ditambahkan.', data: newSeries });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal menambahkan game series.', error: error.message });
  }
};

const updateSeries = async (req, res) => {
  try {
    const series = await GameSeries.findByPk(req.params.id);
    if (!series) {
      return res.status(404).json({ message: 'Game series tidak ditemukan.' });
    }

    const { title, release_year, description } = req.body;
    await series.update({
      title: title ?? series.title,
      release_year: release_year ?? series.release_year,
      description: description ?? series.description,
    });

    return res.status(200).json({ message: 'Game series berhasil diperbarui.', data: series });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal memperbarui game series.', error: error.message });
  }
};

const deleteSeries = async (req, res) => {
  try {
    const series = await GameSeries.findByPk(req.params.id);
    if (!series) {
      return res.status(404).json({ message: 'Game series tidak ditemukan.' });
    }

    await series.destroy();
    return res.status(200).json({ message: 'Game series berhasil dihapus.' });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal menghapus game series.', error: error.message });
  }
};

module.exports = { getAllSeries, getSeriesById, createSeries, updateSeries, deleteSeries };