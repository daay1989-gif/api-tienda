
import { pool } from '../config/db.js';

// GET: Obtener todos los productos
export const obtenerProductos = async (req, res) => {
    try {
        const resultado = await pool.query(
            'SELECT * FROM productos ORDER BY id ASC'
        );

        res.json(resultado.rows);

    } catch (error) {
        console.error('Error al obtener productos:', error.message);

        res.status(500).json({
            error: 'Error al obtener los productos'
        });
    }
};


// GET: Obtener un producto por su ID
export const obtenerProductoPorId = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: 'El ID debe ser un número entero positivo'
            });
        }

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
        console.error('Error al obtener producto:', error.message);

        res.status(500).json({
            error: 'Error al obtener el producto'
        });
    }
};


// POST: Crear un producto
export const crearProducto = async (req, res) => {
    try {
        const { nombre, precio, stock } = req.body;

        if (!nombre || typeof nombre !== 'string' || !nombre.trim()) {
            return res.status(400).json({
                error: 'El nombre es obligatorio'
            });
        }

        if (typeof precio !== 'number' || !Number.isFinite(precio) || precio <= 0) {
            return res.status(400).json({
                error: 'El precio debe ser un número mayor que cero'
            });
        }

        if (!Number.isInteger(stock) || stock < 0) {
            return res.status(400).json({
                error: 'El stock debe ser un número entero igual o mayor que cero'
            });
        }

        const resultado = await pool.query(
            `INSERT INTO productos (nombre, precio, stock)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [nombre.trim(), precio, stock]
        );

        res.status(201).json(resultado.rows[0]);

    } catch (error) {
        console.error('Error al crear producto:', error.message);

        res.status(500).json({
            error: 'Error al crear el producto'
        });
    }
};


// PUT: Actualizar un producto
export const actualizarProducto = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { nombre, precio, stock } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: 'El ID debe ser un número entero positivo'
            });
        }

        if (
            typeof nombre !== 'string' ||
            !nombre.trim() ||
            typeof precio !== 'number' ||
            !Number.isFinite(precio) ||
            precio <= 0 ||
            !Number.isInteger(stock) ||
            stock < 0
        ) {
            return res.status(400).json({
                error: 'Datos del producto inválidos'
            });
        }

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
        console.error('Error al actualizar producto:', error.message);

        res.status(500).json({
            error: 'Error al actualizar el producto'
        });
    }
};


// DELETE: Eliminar un producto
export const eliminarProducto = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: 'El ID debe ser un número entero positivo'
            });
        }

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
        console.error('Error al eliminar producto:', error.message);

        res.status(500).json({
            error: 'Error al eliminar el producto'
        });
    }
};
