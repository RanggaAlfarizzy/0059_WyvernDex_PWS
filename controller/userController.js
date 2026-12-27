const { Op } = require('sequelize');
const { User } = require('../models');

const getAllUsers = async (req, res) => {
  try {
    const { search } = req.query;
    const whereClause = search
      ? {
          [Op.or]: [
            { username: { [Op.iLike]: `%${search}%` } },
            { email: { [Op.iLike]: `%${search}%` } },
          ],
        }
      : {};

    const data = await User.findAll({
      where: whereClause,
      attributes: { exclude: ['password_hash'] },
      order: [['id', 'ASC']],
    });

    return res.status(200).json({ message: 'Berhasil mengambil data users.', data });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil data users.', error: error.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password_hash'] },
    });

    if (!user) {
      return res.status(404).json({ message: 'User tidak ditemukan.' });
    }

    return res.status(200).json({ message: 'Berhasil mengambil detail user.', data: user });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil detail user.', error: error.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password_hash'] },
    });

    if (!user) {
      return res.status(404).json({ message: 'Profil tidak ditemukan.' });
    }

    return res.status(200).json({ message: 'Berhasil mengambil profil.', data: user });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal mengambil profil.', error: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User tidak ditemukan.' });
    }

    const { username, favorite_weapon, role } = req.body;
    await user.update({
      username: username ?? user.username,
      favorite_weapon: favorite_weapon ?? user.favorite_weapon,
      role: req.user.role === 'ADMIN' && role ? role : user.role,
    });

    return res.status(200).json({
      message: 'User berhasil diperbarui.',
      data: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        favorite_weapon: user.favorite_weapon,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal memperbarui user.', error: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User tidak ditemukan.' });
    }

    await user.destroy();
    return res.status(200).json({ message: 'User berhasil dihapus.' });
  } catch (error) {
    return res.status(500).json({ message: 'Gagal menghapus user.', error: error.message });
  }
};

module.exports = { getAllUsers, getUserById, getProfile, updateUser, deleteUser };