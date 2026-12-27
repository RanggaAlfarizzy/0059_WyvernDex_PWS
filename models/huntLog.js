const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const HuntLog = sequelize.define(
  'HuntLog',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    monster_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    weapon_used: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    clear_time: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    hunt_status: {
      type: DataTypes.STRING(30),
      defaultValue: 'SLAYED',
      validate: {
        isIn: [['SLAYED', 'CAPTURED', 'FAILED']],
      },
    },
    strategy_notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    local_proof_image_path: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'hunt_logs',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

module.exports = HuntLog;