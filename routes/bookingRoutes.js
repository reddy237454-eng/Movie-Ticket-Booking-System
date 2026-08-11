const express = require("express");

const {
    createBooking,
    getBookings,
    getBooking,
    cancelBooking
} = require("../controllers/bookingController");

const router = express.Router();

router.post("/", createBooking);

router.get("/", getBookings);

router.get("/:id", getBooking);

router.put("/:id/cancel", cancelBooking);

module.exports = router;