const Movie = require("../models/Movie");

const {
    successResponse,
    errorResponse
} = require("../utils/apiResponse");

// Create movie
const createMovie = async (req, res, next) => {
    try {
        const movie = await Movie.create(req.body);

        return successResponse(
            res,
            201,
            "Movie created successfully",
            movie
        );
    } catch (error) {
        next(error);
    }
};

// Get all movies
const getMovies = async (req, res, next) => {
    try {
        const movies = await Movie.find()
            .sort({ releaseDate: -1 });

        return successResponse(
            res,
            200,
            "Movies fetched successfully",
            movies
        );
    } catch (error) {
        next(error);
    }
};

// Get one movie
const getMovie = async (req, res, next) => {
    try {
        const movie = await Movie.findById(req.params.id);

        if (!movie) {
            return errorResponse(
                res,
                404,
                "Movie not found"
            );
        }

        return successResponse(
            res,
            200,
            "Movie fetched successfully",
            movie
        );
    } catch (error) {
        next(error);
    }
};

// Update movie
const updateMovie = async (req, res, next) => {
    try {
        const movie = await Movie.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!movie) {
            return errorResponse(
                res,
                404,
                "Movie not found"
            );
        }

        return successResponse(
            res,
            200,
            "Movie updated successfully",
            movie
        );
    } catch (error) {
        next(error);
    }
};

// Delete movie
const deleteMovie = async (req, res, next) => {
    try {
        const movie = await Movie.findByIdAndDelete(
            req.params.id
        );

        if (!movie) {
            return errorResponse(
                res,
                404,
                "Movie not found"
            );
        }

        return successResponse(
            res,
            200,
            "Movie deleted successfully"
        );
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createMovie,
    getMovies,
    getMovie,
    updateMovie,
    deleteMovie
};