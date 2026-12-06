const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message;

    if (err.name === "ValidationError") {
        statusCode = 400;
        message = Object.values(err.errors).map((item) => item.message).join(", ");
    }
    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid identifier";
    }
    if (err.code === 11000) {
        statusCode = 409;
        message = "A record with this value already exists";
    }

    // Handle invalid JSON requests
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        statusCode = 400;
        message = "Invalid JSON format";
    }

    res.status(statusCode).json({
        status: statusCode >= 500 ? "error" : "fail",
        message: err.isOperational || statusCode === 400
            ? message
            : "Something went wrong!",
        ...(process.env.NODE_ENV === "development" && {
            stack: err.stack
        })
    });
};

module.exports = errorHandler;