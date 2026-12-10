
import { pool } from '../config/db.js';

// GET: Obtener todos los productos

export const obtenerProductos = async (req, res, next) => {
    try {
        const {
            nombre,
            precioMin,
            precioMax,
            stock,
            pagina = 1,
            limite = 10
        } = req.query;

        // Validar paginación
        const numeroPagina = Number(pagina);
        const cantidad = Number(limite);

        if (
            !Number.isInteger(numeroPagina) ||
            numeroPagina < 1
        ) {
            return res.status(400).json({
                error: 'La página debe ser un entero mayor que cero'
            });
        }

        if (
            !Number.isInteger(cantidad) ||
            cantidad < 1 ||
            cantidad > 100
        ) {
            return res.status(400).json({
                error: 'El límite debe ser un entero entre 1 y 100'
            });
        }

        const offset = (numeroPagina - 1) * cantidad;

        let consulta = 'SELECT * FROM productos WHERE 1=1';
        const valores = [];

        // Buscar por nombre
        if (typeof nombre === 'string' && nombre.trim() !== '') {
            valores.push(`%${nombre.trim()}%`);
            consulta += ` AND nombre ILIKE $${valores.length}`;
        }

        // Precio mínimo
        if (precioMin !== undefined) {
            const minimo = Number(precioMin);

            if (!Number.isFinite(minimo) || minimo < 0) {
                return res.status(400).json({
                    error: 'El precio mínimo debe ser un número mayor o igual a cero'
                });
            }

            valores.push(minimo);
            consulta += ` AND precio >= $${valores.length}`;
        }

        // Precio máximo
        if (precioMax !== undefined) {
            const maximo = Number(precioMax);

            if (!Number.isFinite(maximo) || maximo < 0) {
                return res.status(400).json({
                    error: 'El precio máximo debe ser un número mayor o igual a cero'
                });
            }

            valores.push(maximo);
            consulta += ` AND precio <= $${valores.length}`;
        }

        // Validar rango de precios
        if (
            precioMin !== undefined &&
            precioMax !== undefined &&
            Number(precioMin) > Number(precioMax)
        ) {
            return res.status(400).json({
                error: 'El precio mínimo no puede ser mayor que el precio máximo'
            });
        }

        // Filtrar por stock
        if (stock !== undefined) {
            if (stock !== 'disponible' && stock !== 'agotado') {
                return res.status(400).json({
                    error: 'El stock debe ser disponible o agotado'
                });
            }

            if (stock === 'disponible') {
                consulta += ' AND stock > 0';
            } else {
                consulta += ' AND stock = 0';
            }
        }

        // Ordenar, limitar y paginar
        consulta += ` ORDER BY id ASC LIMIT $${valores.length + 1} OFFSET $${valores.length + 2}`;

        valores.push(cantidad, offset);

        const resultado = await pool.query(consulta, valores);

        res.json({
            pagina: numeroPagina,
            limite: cantidad,
            productos: resultado.rows
        });

    } catch (error) {
        next(error);
    }
};




// GET: Obtener un producto por su ID
export const obtenerProductoPorId = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const resultado = await pool.query(
            'SELECT * FROM productos WHERE id = $1',
            [id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                error: 'Producto no encontrado'
            });
        }

        res.json(resultado.rows[0]);

    } catch (error) {
        next(error);
    }
};


// POST: Crear un producto

export const crearProducto = async (req, res, next) => {
    try {
        const { nombre, precio, stock } = req.body;

        const resultado = await pool.query(
            `INSERT INTO productos (nombre, precio, stock)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [nombre.trim(), precio, stock]
        );

        res.status(201).json(resultado.rows[0]);

    } catch (error) {
        next(error);
    }
};



// PUT: Actualizar un producto

export const actualizarProducto = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const { nombre, precio, stock } = req.body;

        const resultado = await pool.query(
            `UPDATE productos
             SET nombre = $1, precio = $2, stock = $3
             WHERE id = $4
             RETURNING *`,
            [nombre.trim(), precio, stock, id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                error: 'Producto no encontrado'
            });
        }

        res.json(resultado.rows[0]);

    } catch (error) {
        next(error);
    }
};


// DELETE: Eliminar un producto

export const eliminarProducto = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const resultado = await pool.query(
            'DELETE FROM productos WHERE id = $1 RETURNING *',
            [id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                error: 'Producto no encontrado'
            });
        }

        res.json({
            mensaje: 'Producto eliminado correctamente',
            producto: resultado.rows[0]
        });

    } catch (error) {
        next(error);
    }
};
