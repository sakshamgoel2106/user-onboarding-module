const globalErrorHandler = (error, req, res, next) => {
    error.statusCode = error.statusCode || 500;
    error.status = error.status || "error";

    const env = process.env.NODE_ENV || process.env.Node_ENV;

    if (env === "development") {
        return res.status(error.statusCode).json({
            status: error.status,
            message: error.message,
            stack: error.stack,
        });
    }
    //jab mongoosec ke ide error hoga
    if (error.name === "CastError") {
        error.message = `Resource not found. Invalid: ${error.path}`;
        error.statusCode = 404;
    }
    //mongoose me duplicate ke liye error hoga
    if (error.code === 11000) {
        error.message = `Duplicate ${Object.keys(error.keyValue || {})} entered`;
        error.statusCode = 400;
    }
    //invalid json token error 
    if (error.name === "JsonWebTokenError") {
        error.message = "Json Web Token is invalid, Try again";
        error.statusCode = 401;
    }
    //token expire error
    if (error.name === "TokenExpiredError") {
        error.message = "Json Web Token is expired, Try again";
        error.statusCode = 401;
    }
    //send server response 
    res.status(error.statusCode).json({
        status: error.status,
        message: error.message || "something truly went wrong on the server !",
    });
};

export default globalErrorHandler;


