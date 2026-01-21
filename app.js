const express = require("express")
const{slot,Booking}=require("./models")
const db = require('./utils/db-connection')
const slotRoutes = require("./routes/slotR")
const bookingRoutes = require("./routes/boookingR")
const app = express()
let cors = require("cors")

app.use(cors())
app.use(express.json())

app.use("/slots",slotRoutes)
app.use("/bookings",bookingRoutes)
 
db.sync({alter:true})
     .then(()=>{
        app.listen(3000,()=>{
            console.log("servr is running")
        })
     })
     .catch((err)=>{

        console.log(err.message)
     })
     