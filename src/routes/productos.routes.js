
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

// Rutas de productos
router.get('/', obtenerProductos);

router.get('/:id', validarId, obtenerProductoPorId);

router.post('/', validarProducto, crearProducto);

router.put('/:id', validarId, validarProducto, actualizarProducto);

router.delete('/:id', validarId, eliminarProducto);

export default router; 