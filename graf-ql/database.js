const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('central_cupos', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false
});

const Vehiculo = sequelize.define('Vehiculo', {
  tipo_vehiculo: { type: Sequelize.STRING(40), allowNull: false, unique: true },
  estado: { type: Sequelize.BOOLEAN, allowNull: false,defaultValue:false },
  litros:  { type: Sequelize.STRING, allowNull: false, unique: true },
  saldo_litros:  { type: Sequelize.STRING, allowNull: false, unique: true },
  despachos_realizados:  { type: Sequelize.STRING, allowNull: false, unique: true },
}, {
  tableName: 'despachos',   
  timestamps: false
});

module.exports = { sequelize, Recurso };