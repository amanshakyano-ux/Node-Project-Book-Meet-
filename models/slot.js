

const{Sequelize,DataTypes} = require("sequelize")

const sequelize = require('../utils/db-connection')
const slot = sequelize.define("slot",{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
   time:{
        type:DataTypes.TIME,
        allowNull:false
    },
    availableSlots:{
        type:DataTypes.INTEGER,
        defaultValue:3
    }

})
module.exports= slot;