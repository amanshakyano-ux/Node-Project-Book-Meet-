const Booking = require("../models/booking");
const slot=require("../models/slot");
const sequelize = require("../utils/db-connection")

const addBooking =async(req,res)=>{
    const{name,email,slotId}= req.body;
    try{
         if(!name || !email || !slotId)
         {
           return  res.status(400).json({message:"All feilds are mandatory"})
         }


    const result = await sequelize.transaction(async (t) => { //if error comes then it will roll back all

            const slotCheck = await slot.findByPk(slotId,{ transaction: t })

            if(!slotCheck)
                {
                throw new Error("Slot not found")
                }
            if(slotCheck.availableSlots <= 0) 
                {
                throw new Error("This time slot is fully booked");
                }

            const booking =  await Booking.create({
                name:name,
                email:email,
                slotId:slotId
            },{transaction: t})

            slotCheck.availableSlots -= 1;
            await slotCheck.save({transaction:t});
         return {
            name: booking.name,
            time: slotCheck.time
         };
       
             
    });

    res.status(201).json({
         message: "Slot booked successfully",
          res : result
    })

    }catch(err){
        res.status(500).json(err.message)
    }
}
const showAllBooking = async(req,res)=>{
    try{
        const allBooking = await Booking.findAll({
            include:[
                {
                    model:slot,
                    attributes:["time"]
                }
            ]
        })
        if(allBooking.length=== 0)
        {
            res.status(200).json({message:"Booking list is empty!!"})
        }
        res.status(200).json(allBooking)

    }catch(err){
         res.status(500).json(err.message)
    }
}


const cancelBooking = async(req,res)=>{
    try{

        const {id} = req.params;
        const bookedBooking = await Booking.findByPk(id)
        if(!bookedBooking){
           return  res.status(404).json({message:`There is no booking with the id : ${id}`})
        }

        let response = bookedBooking.slotId;
        const slotEdit = await slot.findByPk(response)
        slotEdit.availableSlots += 1;
      await   slotEdit.save();
       const booking =  await Booking.destroy({
            where:{
                id:id
            }
        })
        res.status(200).json({message:"Booking canceled!!"})
    }catch(err){
       res.status(500).json(err.message)
    }

}
module.exports = {addBooking,showAllBooking,cancelBooking}