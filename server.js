
import express from 'express';
import { pool } from './src/config/db.js';
import app from './src/app.js';

const PORT = 3000;

app.use(express.json());

// GET: saludo
app.get('/api/saludo', (req, res) => {
    res.json({
        mensaje: 'Mi primera API REST',
        tecnologia: 'Node.js y Express',
        estado: 'Funcionando correctamente'
    });
});

// GET: obtener todos los productos
app.get('/api/productos', async (req, res) => {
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
});

// POST: crear un producto
app.post('/api/productos', async (req, res) => {
    try {
        const { nombre, precio, stock } = req.body;

        // Validar nombre
        if (!nombre || typeof nombre !== 'string' || !nombre.trim()) {
            return res.status(400).json({
                error: 'El nombre es obligatorio'
            });
        }

        // Validar precio
        if (typeof precio !== 'number' ||
            !Number.isFinite(precio) ||
            precio <= 0) {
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

        // Insertar producto en PostgreSQL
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
});

// PUT: actualizar un producto
app.put('/api/productos/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { nombre, precio, stock } = req.body;

        // Validar ID
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: 'El ID debe ser un número entero positivo'
            });
        }

        // Validar nombre
        if (!nombre || typeof nombre !== 'string' || !nombre.trim()) {
            return res.status(400).json({
                error: 'El nombre es obligatorio'
            });
        }

        // Validar precio
        if (typeof precio !== 'number' ||
            !Number.isFinite(precio) ||
            precio <= 0) {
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

        // Actualizar producto en PostgreSQL
        const resultado = await pool.query(
            `UPDATE productos
             SET nombre = $1, precio = $2, stock = $3
             WHERE id = $4
             RETURNING *`,
            [nombre.trim(), precio, stock, id]
        );

        // Comprobar si existe el producto
        if (resultado.rows.length === 0) {
            return res.status(404).json({
                error: 'Producto no encontrado'
            });
        }

        res.json({
            mensaje: 'Producto actualizado correctamente',
            producto: resultado.rows[0]
        });

    } catch (error) {
        console.error('Error al actualizar producto:', error.message);
        res.status(500).json({
            error: 'Error al actualizar el producto'
        });
    }
});

// DELETE: eliminar un producto
app.delete('/api/productos/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);

        // Validar ID
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: 'El ID debe ser un número entero positivo'
            });
        }

        // Eliminar producto de PostgreSQL
        const resultado = await pool.query(
            'DELETE FROM productos WHERE id = $1 RETURNING *',
            [id]
        );

        // Comprobar si existe el producto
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
});

// GET: comprobar conexión con PostgreSQL
app.get('/api/probar-db', async (req, res) => {
    try {
        const resultado = await pool.query('SELECT NOW()');

        res.json({
            mensaje: 'Conexión exitosa con PostgreSQL',
            fecha: resultado.rows[0].now
        });

    } catch (error) {
        console.error('Error al conectar con PostgreSQL:', error.message);
        res.status(500).json({
            error: 'No se pudo conectar con la base de datos'
        });
    }
});

// Middleware para rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        error: 'Ruta no encontrada'
    });
});

// Middleware para manejar errores
app.use((err, req, res, next) => {
    console.error('Error:', err.message);

    const status = err.status || err.statusCode || 500;

    res.status(status).json({
        error: status === 500
            ? 'Error interno del servidor'
            : err.message
    });
});

// Iniciar servidor
app.listen(process.env.PORT || 3000, () => {
    console.log(`Servidor ejecutándose en http://localhost:${process.env.PORT || 3000}`);
});




