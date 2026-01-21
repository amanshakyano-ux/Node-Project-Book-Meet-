const slot = require("../models/slot")
const {Op} = require("sequelize")
const availableSlots = async(req,res)=>{
    try{

        const slots = await slot.findAll({
            where:{
               availableSlots:{
                    [Op.gt]:0
                }
            }
        })
        if(slots.length === 0) res.status(200).json({message:"All slots filled"})
        res.status(200).json(slots)

    }catch(err){
      res.status(500).json(err.message)
    }
}
const adding_slots = async(req,res)=>{
    try{
      const {time}=req.body;

      if(!time){res.status(400).json({message:"Both feilds are mandatory "})}
      
      await slot.create({
        time:time
        
       })
       res.status(201).json({message:"Slot addedd!!"})
       

    }catch(err){
        res.status(500).json(err.message)
    }
}

module.exports = {adding_slots,availableSlots}