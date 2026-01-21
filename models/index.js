const Booking= require('../models/booking')
const slot =require("../models/slot")

//one to many relation
slot.hasMany(Booking,{foreignKey:"slotId"})
Booking.belongsTo(slot,{foreignKey:"slotId"})

module.exports = {slot,Booking}
