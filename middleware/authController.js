const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Op } = require('sequelize');
const { User, RefreshToken } = require('../models');

const generateTokens = (user) => {
  const payload = { id: user.id, username: user.username, role: user.role };

  const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
  });

  const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  });

  return { accessToken, refreshToken };
};

const register = async (req, res) => {
  try {
    const { username, email, password, favorite_weapon } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Username, email, dan password wajib diisi.' });
    }

    const existingUser = await User.findOne({
      where: { [Op.or]: [{ email }, { username }] },
    });

    if (existingUser) {
      return res.status(409).json({ message: 'Username atau email sudah terdaftar.' });
    }

    const password_hash = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      username,
      email,
      password_hash,
      role: 'HUNTER',
      favorite_weapon: favorite_weapon || 'Great Sword',
    });

    return res.status(201).json({
      message: 'Registrasi berhasil.',
      data: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
        favorite_weapon: newUser.favorite_weapon,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: 'Terjadi kesalahan saat registrasi.', error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email dan password wajib diisi.' });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: 'Email atau password salah.' });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Email atau password salah.' });
    }

    const { accessToken, refreshToken } = generateTokens(user);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await RefreshToken.create({
      user_id: user.id,
      token: refreshToken,
      expires_at: expiresAt,
    });

    return res.status(200).json({
      message: 'Login berhasil.',
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        favorite_weapon: user.favorite_weapon,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: 'Terjadi kesalahan saat login.', error: error.message });
  }
};

const refresh = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({ message: 'Refresh token wajib dikirim.' });
    }

    const storedToken = await RefreshToken.findOne({ where: { token: refreshToken } });
    if (!storedToken) {
      return res.status(403).json({ message: 'Refresh token tidak valid atau sudah logout.' });
    }

    if (new Date() > new Date(storedToken.expires_at)) {
      await storedToken.destroy();
      return res.status(403).json({ message: 'Refresh token sudah kedaluwarsa.' });
    }

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await User.findByPk(decoded.id);
    if (!user) {
      return res.status(404).json({ message: 'User tidak ditemukan.' });
    }

    const accessToken = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_ACCESS_SECRET,
      { expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m' }
    );

    return res.status(200).json({ accessToken });
  } catch (error) {
    return res.status(403).json({ message: 'Refresh token tidak valid.', error: error.message });
  }
};

const logout = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (refreshToken) {
      await RefreshToken.destroy({ where: { token: refreshToken } });
    }
    return res.status(200).json({ message: 'Logout berhasil.' });
  } catch (error) {
    return res.status(500).json({ message: 'Terjadi kesalahan saat logout.', error: error.message });
  }
};

module.exports = { register, login, refresh, logout };