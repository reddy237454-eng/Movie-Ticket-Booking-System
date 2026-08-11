const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        genre: {
            type: String,
            required: true
        },

        language: {
            type: String,
            required: true
        },

        duration: {
            type: Number,
            required: true
        },

        releaseDate: {
            type: Date,
            required: true
        },

        rating: {
            type: Number,
            min: 0,
            max: 10,
            default: 0
        },

        availableSeats: {
            type: Number,
            required: true,
            min: 0
        }
    },
    {
        timestamps: true
    }
);

const Movie = mongoose.model("Movie", movieSchema);

module.exports = Movie;