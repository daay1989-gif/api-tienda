import express from 'express';
import { pool } from './db.js';

const app = express();

app.use(express.json());

const PORT = 3000;

// Middleware para interpretar JSON
app.use(express.json());

// Endpoint GET: saludo
app.get('/api/saludo', (req, res) => {
    res.json({
        mensaje: 'Mi primera API REST',
        tecnologia: 'Node.js y Express',
        estado: 'Funcionando correctamente'
    });
});

// Endpoint GET: obtener productos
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

// Endpoint POST: crear producto
app.post('/api/productos', async (req, res) => {

    const { nombre, precio, stock } = req.body;

    // Validar datos
    if (
        typeof nombre !== 'string' ||
        nombre.trim() === '' ||
        typeof precio !== 'number' ||
        !Number.isFinite(precio) ||
        precio <= 0 ||
        !Number.isInteger(stock) ||
        stock < 0
    ) {
        return res.status(400).json({
            mensaje: 'Datos del producto inválidos'
        });
    }

    // Crear nuevo producto
    const nuevoProducto = {
        id: productos.length > 0
            ? Math.max(...productos.map(p => p.id)) + 1
            : 1,
        nombre: nombre.trim(),
        precio,
        stock
    };

    // Guardar en el arreglo
    productos.push(nuevoProducto);

    // Responder al cliente
    res.status(201).json({
        mensaje: 'Producto creado correctamente',
        producto: nuevoProducto
    });
});


// Endpoint PUT: actualizar un producto//
app.put('/api/productos/:id', (req, res) => {

    const id = Number(req.params.id);

    const { nombre, precio, stock } = req.body;

    // Buscar el producto
    const producto = productos.find(p => p.id === id);

    // Comprobar si existe
    if (!producto) {
        return res.status(404).json({
            mensaje: 'Producto no encontrado'
        });
    }

    // Validar los datos
    if (
        typeof nombre !== 'string' ||
        nombre.trim() === '' ||
        typeof precio !== 'number' ||
        !Number.isFinite(precio) ||
        precio <= 0 ||
        !Number.isInteger(stock) ||
        stock < 0
    ) {
        return res.status(400).json({
            mensaje: 'Datos del producto inválidos'
        });
    }

    // Actualizar producto
    producto.nombre = nombre.trim();
    producto.precio = precio;
    producto.stock = stock;

    res.json({
        mensaje: 'Producto actualizado correctamente',
        producto
    });

});


// Endpoint DELETE: eliminar un producto
app.delete('/api/productos/:id', (req, res) => {

    const id = Number(req.params.id);

    // Buscar la posición del producto
    const indice = productos.findIndex(p => p.id === id);

    // Comprobar si existe
    if (indice === -1) {
        return res.status(404).json({
            mensaje: 'Producto no encontrado'
        });
    }

    // Eliminar producto
    productos.splice(indice, 1);

    res.json({
        mensaje: 'Producto eliminado correctamente'
    });

});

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

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
