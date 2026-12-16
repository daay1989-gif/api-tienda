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
        ],


        components: {
            schemas: {

                Producto: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'integer',
                            example: 1
                        },
                        nombre: {
                            type: 'string',
                            example: 'Notebook Lenovo'
                        },
                        precio: {
                            type: 'number',
                            format: 'float',
                            example: 599990
                        },
                        stock: {
                            type: 'integer',
                            example: 5
                        }
                    }
                },

                CrearProducto: {
                    type: 'object',
                    required: ['nombre', 'precio', 'stock'],
                    properties: {
                        nombre: {
                            type: 'string',
                            maxLength: 100,
                            example: 'Notebook Lenovo'
                        },
                        precio: {
                            type: 'number',
                            exclusiveMinimum: 0,
                            example: 599990
                        },
                        stock: {
                            type: 'integer',
                            minimum: 0,
                            example: 5
                        }
                    },
                    additionalProperties: false
                },

                ActualizarProducto: {
                    type: 'object',
                    required: ['nombre', 'precio', 'stock'],
                    properties: {
                        nombre: {
                            type: 'string',
                            maxLength: 100,
                            example: 'Notebook Lenovo'
                        },
                        precio: {
                            type: 'number',
                            exclusiveMinimum: 0,
                            example: 599990
                        },
                        stock: {
                            type: 'integer',
                            minimum: 0,
                            example: 5
                        }
                    },
                    additionalProperties: false
                },

                Error: {
                    type: 'object',
                    properties: {
                        error: {
                            type: 'string',
                            example: 'Producto no encontrado'
                        }
                    }
                },

                ListaProductos: {
                    type: 'object',
                    properties: {
                        productos: {
                            type: 'array',
                            items: {
                                $ref: '#/components/schemas/Producto'
                            }
                        },
                        total: {
                            type: 'integer',
                            example: 25
                        },
                        pagina: {
                            type: 'integer',
                            example: 1
                        },
                        limite: {
                            type: 'integer',
                            example: 10
                        },
                        totalPaginas: {
                            type: 'integer',
                            example: 3
                        },
                        tienePaginaAnterior: {
                            type: 'boolean',
                            example: false
                        },
                        tienePaginaSiguiente: {
                            type: 'boolean',
                            example: true
                        }
                    }
                },


            }
        }

    },

    apis: ['./src/routes/*.js']
};

export const swaggerSpec = swaggerJsdoc(opciones);
