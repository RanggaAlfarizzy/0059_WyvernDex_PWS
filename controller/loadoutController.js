const { Op } = require('sequelize');
const { HuntLoadout, Monster, User } = require('../models');

const getAllLoadouts = async (req, res) => {
  try {
    const { search, monster_id } = req.query;
    const whereClause = {};

    if (req.user.role !== 'ADMIN') {
      whereClause.user_id = req.user.id;
    }
    if (search) {
      whereClause[Op.or] = [
        { loadout_name: { [Op.iLike]: `%${search}%` } },
        { recommended_weapon: { [Op.iLike]: `%${search}%` } },
      ];
    }
    if (monster_id) whereClause.monster_id = monster_id;

    const data = await HuntLoadout.findAll({
      where: whereClause,
      include: [
        { model: Monster, as: 'monster', attributes: ['id', 'name', 'element_weakness'] },
        { model: User, as: 'user', attributes: ['id', 'username'] },
      ],
      order: [['id', 'DESC']],
    });

    return res.status(200).json({ message: 'Berhasil mengambil data loadout.', data });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil data loadout.', error: error.message });
  }
};

const getLoadoutById = async (req, res) => {
  try {
    const loadout = await HuntLoadout.findByPk(req.params.id, {
      include: [
        { model: Monster, as: 'monster', attributes: ['id', 'name', 'element_weakness'] },
        { model: User, as: 'user', attributes: ['id', 'username'] },
      ],
    });

    if (!loadout) {
      return res.status(404).json({ message: 'Loadout tidak ditemukan.' });
    }
    if (req.user.role !== 'ADMIN' && loadout.user_id !== req.user.id) {
      return res.status(403).json({ message: 'Anda tidak memiliki akses ke loadout ini.' });
    }

    return res.status(200).json({ message: 'Berhasil mengambil detail loadout.', data: loadout });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil detail loadout.', error: error.message });
  }
};

const createLoadout = async (req, res) => {
  try {
    const { monster_id, loadout_name, recommended_weapon, item_pouch_list, canteen_food_buff } = req.body;
    if (!monster_id || !loadout_name) {
      return res.status(400).json({ message: 'monster_id dan loadout_name wajib diisi.' });
    }

    const monster = await Monster.findByPk(monster_id);
    if (!monster) {
      return res.status(404).json({ message: 'Monster tidak ditemukan.' });
    }

    const newLoadout = await HuntLoadout.create({
      user_id: req.user.id,
      monster_id,
      loadout_name,
      recommended_weapon,
      item_pouch_list,
      canteen_food_buff,
    });

    return res.status(201).json({ message: 'Loadout berhasil ditambahkan.', data: newLoadout });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal menambahkan loadout.', error: error.message });
  }
};

const updateLoadout = async (req, res) => {
  try {
    const loadout = await HuntLoadout.findByPk(req.params.id);
    if (!loadout) {
      return res.status(404).json({ message: 'Loadout tidak ditemukan.' });
    }
    if (req.user.role !== 'ADMIN' && loadout.user_id !== req.user.id) {
      return res.status(403).json({ message: 'Anda tidak memiliki akses untuk mengubah loadout ini.' });
    }

    await loadout.update(req.body);
    return res.status(200).json({ message: 'Loadout berhasil diperbarui.', data: loadout });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal memperbarui loadout.', error: error.message });
  }
};

const deleteLoadout = async (req, res) => {
  try {
    const loadout = await HuntLoadout.findByPk(req.params.id);
    if (!loadout) {
      return res.status(404).json({ message: 'Loadout tidak ditemukan.' });
    }
    if (req.user.role !== 'ADMIN' && loadout.user_id !== req.user.id) {
      return res.status(403).json({ message: 'Anda tidak memiliki akses untuk menghapus loadout ini.' });
    }

    await loadout.destroy();
    return res.status(200).json({ message: 'Loadout berhasil dihapus.' });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal menghapus loadout.', error: error.message });
  }
};

module.exports = { getAllLoadouts, getLoadoutById, createLoadout, updateLoadout, deleteLoadout };