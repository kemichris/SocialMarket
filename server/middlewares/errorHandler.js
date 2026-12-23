
const errorHandler = (err, req, res, next) => {
    const isOperational = err.isOperational === true;

    const statusCode = isOperational
        ? err.statusCode || 500
        : 500;

    const message = isOperational
        ? err.message
        : 'Something went wrong. Please try again later.';

    // Developer-facing logs: expose the actual error for debugging.
    console.error('\n========== SERVER ERROR ==========');
    console.error('Method:', req.method);
    console.error('Path:', req.originalUrl);
    console.error('Status Code:', statusCode);
    console.error('Error Name:', err.name);
    console.error('Error Message:', err.message);
    console.error('Stack Trace:\n', err.stack || err);
    console.error('==================================\n');

    // Avoid attempting to send another response if headers were already sent.
    if (res.headersSent) {
        return next(err);
    }

    // Client-facing response: don't expose internal errors.
    res.status(statusCode).json({
        success: false,
        message,
        ...(isOperational && err.errors
            ? { errors: err.errors }
            : {}),
    });
};

export default errorHandler;
