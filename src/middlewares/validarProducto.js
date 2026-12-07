
export const validarProducto = (req, res, next) => {

    // Validar que el cuerpo sea un objeto JSON
    if (
        !req.body ||
        typeof req.body !== 'object' ||
        Array.isArray(req.body) ||
        Object.keys(req.body).length === 0
    ) {
        return res.status(400).json({
            error: 'El cuerpo de la solicitud debe contener un objeto JSON válido'
        });
    }    

        // Validar propiedades permitidas
    const propiedadesPermitidas = ['nombre', 'precio', 'stock'];

    const propiedadesRecibidas = Object.keys(req.body);

    const propiedadesDesconocidas = propiedadesRecibidas.filter(
        propiedad => !propiedadesPermitidas.includes(propiedad)
    );

    if (propiedadesDesconocidas.length > 0) {
        return res.status(400).json({
            error: 'Se enviaron propiedades no permitidas',
            propiedades: propiedadesDesconocidas
        });
    }

    const { nombre, precio, stock } = req.body;

    // Validar nombre
    if (!nombre || typeof nombre !== 'string' || !nombre.trim()) {
        return res.status(400).json({
            error: 'El nombre es obligatorio'
        });
    }
    // Validar longitud del nombre
    if (nombre.trim().length > 100) {
        return res.status(400).json({
        error: 'El nombre no puede superar los 100 caracteres'
        });
    }
    

    // Validar precio
    if (
        typeof precio !== 'number' ||
        !Number.isFinite(precio) ||
        precio <= 0
    ) {
        return res.status(400).json({
            error: 'El precio debe ser un número mayor que cero'
        });
    }

    // Validar máximo de dos decimales
    if (Math.round(precio * 100) !== Math.round(precio * 100) || !Number.isInteger(precio * 100)) {
        return res.status(400).json({
            error: 'El precio no puede tener más de dos decimales'
        });
    }

    // Validar límite de NUMERIC(12, 2)
    if (precio >= 10000000000) {
        return res.status(400).json({
            error: 'El precio supera el máximo permitido'
        });
    }


    if (Math.abs(precio * 100 - Math.round(precio * 100)) > 0.000001) {
        return res.status(400).json({
            error: 'El precio no puede tener más de dos decimales'
        });
    }

    // Validar stock
    if (!Number.isInteger(stock) || stock < 0) {
        return res.status(400).json({
            error: 'El stock debe ser un número entero igual o mayor que cero'
        });
    }

    // Validar límite máximo del stock
    if (stock > 2147483647) {
        return res.status(400).json({
            error: 'El stock supera el máximo permitido'
        });
    }

    // Si los datos son correctos, continuar
    next();
};
