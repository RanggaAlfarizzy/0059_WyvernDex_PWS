const { Op } = require('sequelize');
const { Monster, GameSeries } = require('../models');

const getAllMonsters = async (req, res) => {
  try {
    const { search, series_id, species_type } = req.query;
    const whereClause = {};

    if (search) {
      whereClause[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { element_weakness: { [Op.iLike]: `%${search}%` } },
        { habitat: { [Op.iLike]: `%${search}%` } },
      ];
    }
    if (series_id) whereClause.series_id = series_id;
    if (species_type) whereClause.species_type = { [Op.iLike]: `%${species_type}%` };

    const data = await Monster.findAll({
      where: whereClause,
      include: [{ model: GameSeries, as: 'series', attributes: ['id', 'title', 'release_year'] }],
      order: [['id', 'ASC']],
    });

    return res.status(200).json({ message: 'Berhasil mengambil data monster.', data });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil data monster.', error: error.message });
  }
};

const getMonsterById = async (req, res) => {
  try {
    const monster = await Monster.findByPk(req.params.id, {
      include: [{ model: GameSeries, as: 'series', attributes: ['id', 'title', 'release_year'] }],
    });

    if (!monster) {
      return res.status(404).json({ message: 'Monster tidak ditemukan.' });
    }

    return res.status(200).json({ message: 'Berhasil mengambil detail monster.', data: monster });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil detail monster.', error: error.message });
  }
};

const createMonster = async (req, res) => {
  try {
    const {
      series_id,
      name,
      species_type,
      element_weakness,
      ailment_weakness,
      habitat,
      danger_level,
      image_url,
    } = req.body;

    if (!series_id || !name) {
      return res.status(400).json({ message: 'series_id dan name wajib diisi.' });
    }

    const series = await GameSeries.findByPk(series_id);
    if (!series) {
      return res.status(404).json({ message: 'Game series tidak ditemukan.' });
    }

    const newMonster = await Monster.create({
      series_id,
      name,
      species_type,
      element_weakness,
      ailment_weakness,
      habitat,
      danger_level,
      image_url,
    });

    return res.status(201).json({ message: 'Monster berhasil ditambahkan.', data: newMonster });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal menambahkan monster.', error: error.message });
  }
};

const updateMonster = async (req, res) => {
  try {
    const monster = await Monster.findByPk(req.params.id);
    if (!monster) {
      return res.status(404).json({ message: 'Monster tidak ditemukan.' });
    }

    await monster.update(req.body);
    return res.status(200).json({ message: 'Monster berhasil diperbarui.', data: monster });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal memperbarui monster.', error: error.message });
  }
};

const deleteMonster = async (req, res) => {
  try {
    const monster = await Monster.findByPk(req.params.id);
    if (!monster) {
      return res.status(404).json({ message: 'Monster tidak ditemukan.' });
    }

    await monster.destroy();
    return res.status(200).json({ message: 'Monster berhasil dihapus.' });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal menghapus monster.', error: error.message });
  }
};

module.exports = { getAllMonsters, getMonsterById, createMonster, updateMonster, deleteMonster };