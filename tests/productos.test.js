import { describe, it, expect } from 'vitest';
import request from 'supertest';

import app from '../src/app.js';

describe('GET /api/productos', () => {

    it('debería responder con código 200', async () => {

        const respuesta = await request(app)
            .get('/api/productos');

        expect(respuesta.status).toBe(200);

    });

});
