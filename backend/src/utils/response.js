export const sendSuccess = (res, statusCode = 200, message = 'Success', data = {}) => {
    return res.status(statusCode).json({
        success: true,
        message,
        data,
    });
};

export const sendError = (res, statusCode = 500, message = 'Internal Server Error', errors = null) => {
    const payload = {
        success: false,
        message,
    };
    if (errors) payload.errors = errors;
    return res.status(statusCode).json(payload);
};