const Booking = require("../models/Booking");
const Movie = require("../models/Movie");

const {
    successResponse,
    errorResponse
} = require("../utils/apiResponse");

// Create booking
const createBooking = async (req, res, next) => {
    try {
        const {
            movie,
            numberOfSeats
        } = req.body;

        const selectedMovie = await Movie.findById(movie);

        if (!selectedMovie) {
            return errorResponse(
                res,
                404,
                "Movie not found"
            );
        }

        if (
            selectedMovie.availableSeats <
            numberOfSeats
        ) {
            return errorResponse(
                res,
                400,
                "Not enough seats available"
            );
        }

        const booking = await Booking.create(req.body);

        selectedMovie.availableSeats -= numberOfSeats;

        await selectedMovie.save();

        return successResponse(
            res,
            201,
            "Movie ticket booked successfully",
            booking
        );

    } catch (error) {
        next(error);
    }
};

// Get all bookings
const getBookings = async (req, res, next) => {
    try {
        const bookings = await Booking.find()
            .populate("movie")
            .sort({ createdAt: -1 });

        return successResponse(
            res,
            200,
            "Bookings fetched successfully",
            bookings
        );

    } catch (error) {
        next(error);
    }
};

// Get one booking
const getBooking = async (req, res, next) => {
    try {
        const booking = await Booking.findById(
            req.params.id
        ).populate("movie");

        if (!booking) {
            return errorResponse(
                res,
                404,
                "Booking not found"
            );
        }

        return successResponse(
            res,
            200,
            "Booking fetched successfully",
            booking
        );

    } catch (error) {
        next(error);
    }
};

// Cancel booking
const cancelBooking = async (req, res, next) => {
    try {
        const booking = await Booking.findById(
            req.params.id
        );

        if (!booking) {
            return errorResponse(
                res,
                404,
                "Booking not found"
            );
        }

        if (booking.status === "Cancelled") {
            return errorResponse(
                res,
                400,
                "Booking already cancelled"
            );
        }

        booking.status = "Cancelled";

        await booking.save();

        await Movie.findByIdAndUpdate(
            booking.movie,
            {
                $inc: {
                    availableSeats: booking.numberOfSeats
                }
            }
        );

        return successResponse(
            res,
            200,
            "Booking cancelled successfully",
            booking
        );

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createBooking,
    getBookings,
    getBooking,
    cancelBooking
};