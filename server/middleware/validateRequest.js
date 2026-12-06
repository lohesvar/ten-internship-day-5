const AppError = require("../utils/AppError");

const validateRequest = (validationFn) => {
    return (req, res, next) => {
        const error = validationFn(req);

        if (error) {
            return next(new AppError(error, 400));
        }

        next();
    };
};

module.exports = validateRequest;