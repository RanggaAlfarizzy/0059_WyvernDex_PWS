const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const HuntLoadout = sequelize.define(
  'HuntLoadout',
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
    loadout_name: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    recommended_weapon: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    item_pouch_list: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    canteen_food_buff: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
  },
  {
    tableName: 'hunt_loadouts',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

module.exports = HuntLoadout;