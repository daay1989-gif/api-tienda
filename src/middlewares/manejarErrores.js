export const manejarErrores = (err, req, res, next) => {

    console.error('Error:', err.message);

    // Si ya se enviaron encabezados, Express continúa
    // con su propio manejo del error.
    if (res.headersSent) {
        return next(err);
    }

    const status = err.status || err.statusCode || 500;

    res.status(status).json({
        error: status >= 500
            ? 'Error interno del servidor'
            : err.message
    });
};