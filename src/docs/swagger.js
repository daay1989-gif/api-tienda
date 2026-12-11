import swaggerJsdoc from 'swagger-jsdoc';

const opciones = {
    definition: {
        openapi: '3.0.0',

        info: {
            title: 'API Tienda',
            version: '1.0.0',
            description: 'API REST para administrar productos de una tienda, desarrollada con Node.js, Express y PostgreSQL.'
        },

        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Servidor local de desarrollo'
            }
        ],

        tags: [
            {
                name: 'Productos',
                description: 'Operaciones relacionadas con los productos'
            }
        ]
    },

    apis: ['./src/routes/*.js']
};

export const swaggerSpec = swaggerJsdoc(opciones);
