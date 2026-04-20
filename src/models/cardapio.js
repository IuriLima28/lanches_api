const connection = require('../config/database');
const {DataTypes} = require ('sequelize');

const Cardapio = connection.define("Cardapio",{
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name:{
        type: DataTypes.STRING,
        allowNull: false
    },
    categoria:{
        type: DataTypes.STRING,
        allowNull: false
    },
    descricao:{
        type: DataTypes.STRING,
        allowNull: false
    },
    preco:{
        type: DataTypes.FLOAT,
        allowNull: false,
        defaultValue: 0
    }},
    {
        tableName: "cardapio",
        timestamps: true
    }
);

module.exports = Cardapio
