const express = require("express")
const router = express.Router()

const bookingController = require('../controller/bookingC')

router.post("/addBooking",bookingController.addBooking)
router.get("/showAllBookings",bookingController.showAllBooking)
router.delete("/cancelBooking/:id",bookingController.cancelBooking)
module.exports = router;