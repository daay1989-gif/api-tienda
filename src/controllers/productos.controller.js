
import { pool } from '../config/db.js';

// GET: Obtener todos los productos
export const obtenerProductos = async (req, res, next) => {
    try {
        const resultado = await pool.query(
            'SELECT * FROM productos ORDER BY id ASC'
        );

        res.json(resultado.rows);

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
