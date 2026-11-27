
export const validarProducto = (req, res, next) => {

    const { nombre, precio, stock } = req.body;

    // Validar nombre
    if (!nombre || typeof nombre !== 'string' || !nombre.trim()) {
        return res.status(400).json({
            error: 'El nombre es obligatorio'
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

    // Validar stock
    if (!Number.isInteger(stock) || stock < 0) {
        return res.status(400).json({
            error: 'El stock debe ser un número entero igual o mayor que cero'
        });
    }

    // Si los datos son correctos, continuar
    next();
};
