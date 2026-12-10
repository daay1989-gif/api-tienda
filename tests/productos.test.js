import { describe, it, expect } from 'vitest';
import request from 'supertest';

import app from '../src/app.js';

// ==========================================
// PRUEBAS: GET /api/productos
// ==========================================

describe('GET /api/productos', () => {

    it('debería responder con código 200', async () => {

        const respuesta = await request(app)
            .get('/api/productos');

        expect(respuesta.status).toBe(200);

    });

    it('debería devolver la estructura correcta', async () => {

        const respuesta = await request(app)
            .get('/api/productos');

        expect(respuesta.body).toHaveProperty('pagina');
        expect(respuesta.body).toHaveProperty('limite');
        expect(respuesta.body).toHaveProperty('total');
        expect(respuesta.body).toHaveProperty('totalPaginas');
        expect(respuesta.body).toHaveProperty('productos');

        expect(Array.isArray(respuesta.body.productos)).toBe(true);

    });

});

// ==========================================
// PRUEBAS: GET /api/productos/:id
// ==========================================

describe('GET /api/productos/:id', () => {

    it('debería obtener un producto existente', async () => {

        const respuesta = await request(app)
            .get('/api/productos/2');

        expect(respuesta.status).toBe(200);

    });

    it('debería devolver los datos del producto', async () => {

        const respuesta = await request(app)
            .get('/api/productos/2');

        expect(respuesta.body).toHaveProperty('id');
        expect(respuesta.body).toHaveProperty('nombre');
        expect(respuesta.body).toHaveProperty('precio');
        expect(respuesta.body).toHaveProperty('stock');

    });

    it('debería responder 404 cuando el producto no existe', async () => {

        const respuesta = await request(app)
            .get('/api/productos/999999');

        expect(respuesta.status).toBe(404);

    });

});


describe('POST /api/productos', () => {

    it('debería crear un producto correctamente', async () => {

        const nuevoProducto = {
            nombre: 'Producto de prueba automatizada',
            precio: 45990,
            stock: 10
        };

        const respuesta = await request(app)
            .post('/api/productos')
            .send(nuevoProducto);

        expect(respuesta.status).toBe(201);

        expect(respuesta.body).toHaveProperty('id');
        expect(respuesta.body.nombre).toBe(nuevoProducto.nombre);

    });

    it('debería rechazar un producto sin nombre', async () => {

        const nuevoProducto = {
            precio: 45990,
            stock: 10
        };

        const respuesta = await request(app)
            .post('/api/productos')
            .send(nuevoProducto);

        expect(respuesta.status).toBe(400);

    });

});

