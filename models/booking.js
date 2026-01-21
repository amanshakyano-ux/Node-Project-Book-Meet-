const {Sequelize,DataTypes} = require('sequelize')
const sequelize = require("../utils/db-connection")

const Booking = sequelize.define("booking",{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,

    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false
    }
})
module.exports = Booking;