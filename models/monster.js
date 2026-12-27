const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Monster = sequelize.define(
  'Monster',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    series_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    species_type: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    element_weakness: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    ailment_weakness: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    habitat: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    danger_level: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
    image_url: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'monsters',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

module.exports = Monster;