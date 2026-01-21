const express =require('express')

const router= express.Router()

const slotController= require("../controller/slotC")

router.post("/addSlot",slotController.adding_slots)
router.get("/showAvailableSlots",slotController.availableSlots)

module.exports = router;

