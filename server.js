import express from 'express';

const app = express();

const PORT = 3000;

// Middleware para interpretar JSON
app.use(express.json());

// Primera ruta de nuestra API
app.get('/api/saludo', (req, res) => {
    res.json({
        mensaje: 'Mi primera API REST',
        tecnologia: 'Node.js y Express',
        estado: 'Funcionando correctamente'
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
