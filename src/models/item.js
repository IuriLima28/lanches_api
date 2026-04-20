const connection = require('../config/database');
const {DataTypes} = require ('sequelize');

const Item = connection.define("Item",{
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    pedidoId:{
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "Pedido",
            key: "id"
        }
    },
    cardapioId:{
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: true,
    }},
    {
        tableName: "cardapio",
        timestamps: true
    }
);

module.exports = Item;