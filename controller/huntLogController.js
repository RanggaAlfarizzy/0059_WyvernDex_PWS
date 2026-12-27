const { Op } = require('sequelize');
const { HuntLog, Monster, User } = require('../models');

const getAllHuntLogs = async (req, res) => {
  try {
    const { search, hunt_status, monster_id } = req.query;
    const whereClause = {};

    if (req.user.role !== 'ADMIN') {
      whereClause.user_id = req.user.id;
    }
    if (search) {
      whereClause[Op.or] = [
        { weapon_used: { [Op.iLike]: `%${search}%` } },
        { strategy_notes: { [Op.iLike]: `%${search}%` } },
      ];
    }
    if (hunt_status) whereClause.hunt_status = hunt_status;
    if (monster_id) whereClause.monster_id = monster_id;

    const data = await HuntLog.findAll({
      where: whereClause,
      include: [
        { model: Monster, as: 'monster', attributes: ['id', 'name', 'habitat'] },
        { model: User, as: 'user', attributes: ['id', 'username'] },
      ],
      order: [['id', 'DESC']],
    });

    return res.status(200).json({ message: 'Berhasil mengambil data hunt log.', data });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil data hunt log.', error: error.message });
  }
};

const getHuntLogById = async (req, res) => {
  try {
    const log = await HuntLog.findByPk(req.params.id, {
      include: [
        { model: Monster, as: 'monster', attributes: ['id', 'name', 'habitat'] },
        { model: User, as: 'user', attributes: ['id', 'username'] },
      ],
    });

    if (!log) {
      return res.status(404).json({ message: 'Hunt log tidak ditemukan.' });
    }
    if (req.user.role !== 'ADMIN' && log.user_id !== req.user.id) {
      return res.status(403).json({ message: 'Anda tidak memiliki akses ke hunt log ini.' });
    }

    return res.status(200).json({ message: 'Berhasil mengambil detail hunt log.', data: log });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil detail hunt log.', error: error.message });
  }
};

const createHuntLog = async (req, res) => {
  try {
    const { monster_id, weapon_used, clear_time, hunt_status, strategy_notes, local_proof_image_path } = req.body;
    if (!monster_id) {
      return res.status(400).json({ message: 'monster_id wajib diisi.' });
    }

    const monster = await Monster.findByPk(monster_id);
    if (!monster) {
      return res.status(404).json({ message: 'Monster tidak ditemukan.' });
    }

    const newLog = await HuntLog.create({
      user_id: req.user.id,
      monster_id,
      weapon_used,
      clear_time,
      hunt_status: hunt_status || 'SLAYED',
      strategy_notes,
      local_proof_image_path,
    });

    return res.status(201).json({ message: 'Hunt log berhasil ditambahkan.', data: newLog });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal menambahkan hunt log.', error: error.message });
  }
};

const updateHuntLog = async (req, res) => {
  try {
    const log = await HuntLog.findByPk(req.params.id);
    if (!log) {
      return res.status(404).json({ message: 'Hunt log tidak ditemukan.' });
    }
    if (req.user.role !== 'ADMIN' && log.user_id !== req.user.id) {
      return res.status(403).json({ message: 'Anda tidak memiliki akses untuk mengubah hunt log ini.' });
    }

    await log.update(req.body);
    return res.status(200).json({ message: 'Hunt log berhasil diperbarui.', data: log });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal memperbarui hunt log.', error: error.message });
  }
};

const deleteHuntLog = async (req, res) => {
  try {
    const log = await HuntLog.findByPk(req.params.id);
    if (!log) {
      return res.status(404).json({ message: 'Hunt log tidak ditemukan.' });
    }
    if (req.user.role !== 'ADMIN' && log.user_id !== req.user.id) {
      return res.status(403).json({ message: 'Anda tidak memiliki akses untuk menghapus hunt log ini.' });
    }

    await log.destroy();
    return res.status(200).json({ message: 'Hunt log berhasil dihapus.' });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal menghapus hunt log.', error: error.message });
  }
};

module.exports = { getAllHuntLogs, getHuntLogById, createHuntLog, updateHuntLog, deleteHuntLog };