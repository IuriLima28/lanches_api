const connection = require('../config/database');
const {DataTypes} = require ('sequelize');
const Item = require('./item')

const Pedido = connection.define("Pedido",{
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    observacoes:{
        type: DataTypes.STRING,
        allowNull: false
    },
    precototal:{
        type: DataTypes.FLOAT,
        allowNull: false,
        defaultValue: 0
    },
    status: {
         type: DataTypes.ENUM('pendente', 'preparando', 'entregue', 'cancelado'),
         defaultValue: 'pendente'
    }},
    {
        tableName: "pedidos",
        timestamps: true
    }
);

Pedido.hasMany(Item)

module.exports = Pedido;