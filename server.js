const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

const movieRoutes = require("./routes/movieRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const errorHandler = require("./middleware/errorHandler");

dotenv.config();

connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static("public"));

// Home route
app.get("/", (req, res) => {
    res.send("Movie Ticket Booking System is running");
});

// API routes
app.use("/api/movies", movieRoutes);
app.use("/api/bookings", bookingRoutes);

// Error handler
app.use(errorHandler);

// Server
const PORT = process.env.PORT || 5002;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});