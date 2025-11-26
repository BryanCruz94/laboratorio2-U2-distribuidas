const {Sequelize, DataTypes} = require ('sequelize');

const sequelize = new Sequelize('biblioteca_orm','postgres','admin',{
    host: 'localhost',
    dialect: 'postgres',
    port: '5432'
});

module.exports = { sequelize, DataTypes };