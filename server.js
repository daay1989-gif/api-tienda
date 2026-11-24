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
    
app.get('/api/productos', (req, res) => {

    const productos = [
        {
            id: 1,
            nombre: 'Notebook',
            precio: 599990
        },
        {
            id: 2,
            nombre: 'Mouse',
            precio: 15990
        },
        {
            id: 3,
            nombre: 'Teclado',
            precio: 25990
        }
    ];

    res.json(productos);

});    
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
