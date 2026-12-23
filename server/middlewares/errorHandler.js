const errorHandler = (err, req, res, next) => {
    console.error('❌ ERROR:', {
        method: req.method,
        path: req.path,
        statusCode: err.statusCode || 500,
        message: err.isOperational ? err.message : 'Internal server error',
    });

    const statusCode = err.statusCode || 500;

    const message = err.isOperational
        ? err.message
        : 'Something went wrong. Please try again later.';

    res.status(statusCode).json({
        success: false,
        message,
        ...(err.isOperational && err.errors
            ? { errors: err.errors }
            : {}),
    });
};


export default errorHandler;
