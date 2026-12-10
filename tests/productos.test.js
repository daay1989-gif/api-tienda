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

// ==========================================
// PRUEBAS: POST /api/productos
// ==========================================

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

    it('debería rechazar un precio negativo', async () => {

        const nuevoProducto = {
            nombre: 'Producto inválido',
            precio: -1000,
            stock: 10
        };

        const respuesta = await request(app)
            .post('/api/productos')
            .send(nuevoProducto);

        expect(respuesta.status).toBe(400);

    });

    it('debería rechazar un precio igual a cero', async () => {

        const nuevoProducto = {
            nombre: 'Producto inválido',
            precio: 0,
            stock: 10
        };

        const respuesta = await request(app)
            .post('/api/productos')
            .send(nuevoProducto);

        expect(respuesta.status).toBe(400);

    });

    it('debería rechazar un stock negativo', async () => {

        const nuevoProducto = {
            nombre: 'Producto inválido',
            precio: 45990,
            stock: -5
        };

        const respuesta = await request(app)
            .post('/api/productos')
            .send(nuevoProducto);

        expect(respuesta.status).toBe(400);

    });

});


describe('PUT /api/productos/:id', () => {

    it('debería actualizar un producto existente', async () => {

        // Crear un producto para esta prueba
        const producto = await request(app)
            .post('/api/productos')
            .send({
                nombre: 'Producto para actualizar',
                precio: 20000,
                stock: 5
            });

        const id = producto.body.id;

        // Actualizar el producto
        const respuesta = await request(app)
            .put(`/api/productos/${id}`)
            .send({
                nombre: 'Producto actualizado',
                precio: 35000,
                stock: 15
            });

        expect(respuesta.status).toBe(200);
        expect(respuesta.body.nombre).toBe('Producto actualizado');

    });

    it('debería responder 404 si el producto no existe', async () => {

        const respuesta = await request(app)
            .put('/api/productos/999999')
            .send({
                nombre: 'Producto inexistente',
                precio: 10000,
                stock: 5
            });

        expect(respuesta.status).toBe(404);

    });

    it('debería rechazar una actualización con precio negativo', async () => {

        const producto = await request(app)
            .post('/api/productos')
            .send({
                nombre: 'Producto para validar PUT',
                precio: 20000,
                stock: 5
            });

        const id = producto.body.id;

        const respuesta = await request(app)
            .put(`/api/productos/${id}`)
            .send({
                nombre: 'Producto inválido',
                precio: -500,
                stock: 5
            });

        expect(respuesta.status).toBe(400);

    });

});


describe('DELETE /api/productos/:id', () => {

    it('debería eliminar un producto existente', async () => {

        // Crear un producto para eliminar
        const producto = await request(app)
            .post('/api/productos')
            .send({
                nombre: 'Producto para eliminar',
                precio: 15000,
                stock: 3
            });

        const id = producto.body.id;

        // Eliminar el producto
        const respuesta = await request(app)
            .delete(`/api/productos/${id}`);

        expect(respuesta.status).toBe(200);

    });

    it('debería responder 404 si el producto no existe', async () => {

        const respuesta = await request(app)
            .delete('/api/productos/999999');

        expect(respuesta.status).toBe(404);

    });

});

