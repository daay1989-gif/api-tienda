
import express from 'express';
import { validarProducto } from '../middlewares/validarProducto.js';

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
router.get('/:id', obtenerProductoPorId);
router.post('/', validarProducto,crearProducto);
router.put('/:id', validarProducto, actualizarProducto);
router.delete('/:id', eliminarProducto);

export default router; 