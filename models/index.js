const sequelize = require('../config/db');
const User = require('./user');
const RefreshToken = require('./refreshToken');
const GameSeries = require('./gameSeries');
const Monster = require('./monster');
const HuntLoadout = require('./huntLoadout');
const HuntLog = require('./huntLog');

// User <-> RefreshToken (1:N)
User.hasMany(RefreshToken, { foreignKey: 'user_id', as: 'refreshTokens', onDelete: 'CASCADE' });
RefreshToken.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// GameSeries <-> Monster (1:N)
GameSeries.hasMany(Monster, { foreignKey: 'series_id', as: 'monsters', onDelete: 'CASCADE' });
Monster.belongsTo(GameSeries, { foreignKey: 'series_id', as: 'series' });

// User <-> HuntLoadout (1:N)
User.hasMany(HuntLoadout, { foreignKey: 'user_id', as: 'loadouts', onDelete: 'CASCADE' });
HuntLoadout.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Monster <-> HuntLoadout (1:N)
Monster.hasMany(HuntLoadout, { foreignKey: 'monster_id', as: 'loadouts', onDelete: 'CASCADE' });
HuntLoadout.belongsTo(Monster, { foreignKey: 'monster_id', as: 'monster' });

// User <-> HuntLog (1:N)
User.hasMany(HuntLog, { foreignKey: 'user_id', as: 'huntLogs', onDelete: 'CASCADE' });
HuntLog.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Monster <-> HuntLog (1:N)
Monster.hasMany(HuntLog, { foreignKey: 'monster_id', as: 'huntLogs', onDelete: 'CASCADE' });
HuntLog.belongsTo(Monster, { foreignKey: 'monster_id', as: 'monster' });

module.exports = {
  sequelize,
  User,
  RefreshToken,
  GameSeries,
  Monster,
  HuntLoadout,
  HuntLog,
};