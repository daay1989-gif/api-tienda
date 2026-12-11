import express from 'express';
import { pool } from './config/db.js';
import productosRoutes from './routes/productos.routes.js';
import { manejarErrores } from './middlewares/manejarErrores.js';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './docs/swagger.js';

const app = express();

app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Ruta de saludo
app.get('/api/saludo', (req, res) => {
    res.json({
        mensaje: 'Mi primera API REST',
        tecnologia: 'Node.js y Express',
        estado: 'Funcionando correctamente'
    });
});

// Comprobar conexión con PostgreSQL
app.get('/api/probar-db', async (req, res) => {
    try {
        const resultado = await pool.query('SELECT NOW()');

        res.json({
            mensaje: 'Conexión exitosa con PostgreSQL',
            fecha: resultado.rows[0].now
        });
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            error: 'No se pudo conectar con la base de datos'
        });
    }
});

// Rutas de productos
app.use('/api/productos', productosRoutes);

// Ruta 404
app.use((req, res) => {
    res.status(404).json({
        error: 'Ruta no encontrada'
    });
});


// Manejo centralizado de errores
app.use(manejarErrores);

export default app;
