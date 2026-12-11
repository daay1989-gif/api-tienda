
import express from 'express';
import { validarProducto } from '../middlewares/validarProducto.js';
import { validarId } from '../middlewares/validarId.js';

import {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} from '../controllers/productos.controller.js';

const router = express.Router();


/**
 * @swagger
 * /api/productos:
 *   get:
 *     summary: Obtener todos los productos
 *     tags: [Productos]
 *     responses:
 *       200:
 *         description: Lista de productos obtenida correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 productos:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Producto'
 */


// Rutas de productos
router.get('/', obtenerProductos);

router.get('/:id', validarId, obtenerProductoPorId);

router.post('/', validarProducto, crearProducto);

router.put('/:id', validarId, validarProducto, actualizarProducto);

router.delete('/:id', validarId, eliminarProducto);

export default router; 