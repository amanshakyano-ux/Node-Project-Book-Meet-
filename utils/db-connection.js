const {Sequelize} = require("sequelize")
const sequelize = new Sequelize ("expensetracker","root","972013",{
    host:"localhost",
    dialect:"mysql"
});

    ( async ()=>
        {try
            {
                await sequelize.authenticate()
                 .then(()=>{
                    console.log("Connection with db ")
                 })
                console.log("Connec")
        
            }catch(err){
    console.log(err.message)
    }})();


    module.exports = sequelize;