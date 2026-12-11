import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';

import app from '../src/app.js';
import { pool } from '../src/config/db.js';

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

        // Creamos un producto para esta prueba
        const productoCreado = await request(app)
            .post('/api/productos')
            .send({
                nombre: 'Producto para prueba GET',
                precio: 15000,
                stock: 10
            });

        // Obtenemos el ID generado por PostgreSQL
        const id = productoCreado.body.id;

        // Consultamos el producto utilizando su ID
        const respuesta = await request(app)
            .get(`/api/productos/${id}`);

        expect(respuesta.status).toBe(200);

    });

    it('debería devolver los datos del producto', async () => {

        const productoCreado = await request(app)
            .post('/api/productos')
            .send({
                nombre: 'Producto para comprobar datos',
                precio: 20000,
                stock: 5
            });

        const id = productoCreado.body.id;

        const respuesta = await request(app)
            .get(`/api/productos/${id}`);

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

// ==========================================
// PRUEBAS: PUT /api/productos/:id
// ==========================================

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

// ==========================================
// PRUEBAS: DELETE /api/productos/:id
// ==========================================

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

// ==========================================
// PRUEBAS: GET /api/productos - filtros
// ==========================================

describe('GET /api/productos - filtros', () => {



    it('debería filtrar productos por nombre', async () => {

        // Generamos un nombre único para esta ejecución
        const nombrePrueba = `Notebook Filtro ${Date.now()}`;

        const productoCreado = await request(app)
            .post('/api/productos')
            .send({
                nombre: nombrePrueba,
                precio: 500000,
                stock: 10
            });

        // Comprobamos que el producto se creó
        expect(productoCreado.status).toBe(201);
        expect(productoCreado.body).toHaveProperty('id');

        // Buscamos utilizando el nombre único
        const respuesta = await request(app)
            .get('/api/productos')
            .query({ nombre: nombrePrueba });

        expect(respuesta.status).toBe(200);
        expect(respuesta.body.productos.length).toBeGreaterThan(0);

        // Comprobamos que encontramos exactamente el producto creado
        expect(
            respuesta.body.productos.some(
                producto => Number(producto.id) === Number(productoCreado.body.id)
            )
        ).toBe(true);

    });





    it('debería filtrar productos por precio mínimo', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({ precioMin: 10000 });

        expect(respuesta.status).toBe(200);

        expect(
            respuesta.body.productos.every(
                producto => Number(producto.precio) >= 10000
            )
        ).toBe(true);

    });

    it('debería filtrar productos por precio máximo', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({ precioMax: 100000 });

        expect(respuesta.status).toBe(200);

        expect(
            respuesta.body.productos.every(
                producto => Number(producto.precio) <= 100000
            )
        ).toBe(true);

    });

    it('debería filtrar productos disponibles', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({ stock: 'disponible' });

        expect(respuesta.status).toBe(200);

        expect(
            respuesta.body.productos.every(
                producto => Number(producto.stock) > 0
            )
        ).toBe(true);

    });

    it('debería filtrar productos agotados', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({ stock: 'agotado' });

        expect(respuesta.status).toBe(200);

        expect(
            respuesta.body.productos.every(
                producto => Number(producto.stock) === 0
            )
        ).toBe(true);

    });

    it('debería devolver la cantidad de productos solicitada por página', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({
                pagina: 1,
                limite: 2
            });

        expect(respuesta.status).toBe(200);
        expect(respuesta.body.productos.length).toBeLessThanOrEqual(2);
        expect(respuesta.body).toHaveProperty('pagina');
        expect(respuesta.body).toHaveProperty('limite');
        expect(respuesta.body.limite).toBe(2);

    });

    it('debería ordenar productos por precio ascendente', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({
                ordenarPor: 'precio',
                orden: 'ASC'
            });

        expect(respuesta.status).toBe(200);

        const precios = respuesta.body.productos.map(
            producto => Number(producto.precio)
        );

        const preciosOrdenados = [...precios].sort(
            (a, b) => a - b
        );

        expect(precios).toEqual(preciosOrdenados);

    });

    it('debería ordenar productos por precio descendente', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({
                ordenarPor: 'precio',
                orden: 'DESC'
            });

        expect(respuesta.status).toBe(200);

        const precios = respuesta.body.productos.map(
            producto => Number(producto.precio)
        );

        const preciosOrdenados = [...precios].sort(
            (a, b) => b - a
        );

        expect(precios).toEqual(preciosOrdenados);

    });

    it('debería rechazar un campo de ordenamiento no permitido', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({
                ordenarPor: 'password',
                orden: 'ASC'
            });

        expect(respuesta.status).toBe(400);

    });

    it('debería rechazar una dirección de ordenamiento inválida', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({
                ordenarPor: 'precio',
                orden: 'INVALIDO'
            });

        expect(respuesta.status).toBe(400);

    });

    it('debería rechazar un precio mínimo no numérico', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({
                precioMin: 'abc'
            });

        expect(respuesta.status).toBe(400);

    });

    it('debería rechazar un precio máximo no numérico', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({
                precioMax: 'abc'
            });

        expect(respuesta.status).toBe(400);

    });


    it('debería rechazar una página igual a cero', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({ pagina: 0 });

        expect(respuesta.status).toBe(400);

    });

    it('debería rechazar una página negativa', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({ pagina: -1 });

        expect(respuesta.status).toBe(400);

    });

    it('debería rechazar una página no numérica', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({ pagina: 'abc' });

        expect(respuesta.status).toBe(400);

    });

    it('debería rechazar un límite igual a cero', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({ limite: 0 });

        expect(respuesta.status).toBe(400);

    });

    it('debería rechazar un límite superior a 100', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({ limite: 150 });

        expect(respuesta.status).toBe(400);

    });

    it('debería rechazar un límite no numérico', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({ limite: 'abc' });

        expect(respuesta.status).toBe(400);

    });


    it('debería rechazar un precio mínimo mayor que el máximo', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({
                precioMin: 500000,
                precioMax: 100000
            });

        expect(respuesta.status).toBe(400);

    });

    it('debería rechazar un filtro de stock inválido', async () => {

        const respuesta = await request(app)
            .get('/api/productos')
            .query({ stock: 'otro' });

        expect(respuesta.status).toBe(400);

    });

    it('debería rechazar una página repetida', async () => {

        const respuesta = await request(app)
            .get('/api/productos?pagina=1&pagina=2');

        expect(respuesta.status).toBe(400);

    });

    it('debería rechazar un límite repetido', async () => {

        const respuesta = await request(app)
            .get('/api/productos?limite=10&limite=20');

        expect(respuesta.status).toBe(400);

    });


});


describe('Rutas inexistentes', () => {

    it('debería responder 404 cuando se consulta una ruta inexistente', async () => {

        const respuesta = await request(app)
            .get('/api/ruta-que-no-existe');

        expect(respuesta.status).toBe(404);

        expect(respuesta.body).toHaveProperty('error');

    });


    it('debería responder 404 ante un POST a una ruta inexistente', async () => {

        const respuesta = await request(app)
            .post('/api/ruta-que-no-existe')
            .send({
                nombre: 'Producto prueba',
                precio: 1000,
                stock: 5
            });

        expect(respuesta.status).toBe(404);
        expect(respuesta.body).toHaveProperty('error');

    });

    it('debería responder 404 ante un PUT a una ruta inexistente', async () => {

        const respuesta = await request(app)
            .put('/api/ruta-que-no-existe/1')
            .send({
                nombre: 'Producto actualizado',
                precio: 2000,
                stock: 10
            });

        expect(respuesta.status).toBe(404);
        expect(respuesta.body).toHaveProperty('error');

    });

    it('debería responder 404 ante un DELETE a una ruta inexistente', async () => {

        const respuesta = await request(app)
            .delete('/api/ruta-que-no-existe/1');

        expect(respuesta.status).toBe(404);
        expect(respuesta.body).toHaveProperty('error');


    });
});

// ==========================================
// CIERRE DEL POOL (al final del archivo)
// ==========================================

afterAll(async () => {
    await pool.end();
});
