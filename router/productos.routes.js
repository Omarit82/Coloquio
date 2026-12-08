const {cargarProducto,obtenerTodos,obtenerPorId,actualizarProducto,eliminarProducto} = require('../controller/productos.controller.js');
const { Router } = require('express');

const productosRouter = Router();

/*CRUD para productos */
/*Create*/
productosRouter.post('/',cargarProducto);
/*Read */
productosRouter.get('/',obtenerTodos);
productosRouter.get('/:id',obtenerPorId);
/*Update */
productosRouter.put('/:id',actualizarProducto);
/*Delete */
productosRouter.delete('/:id',eliminarProducto);

module.exports = productosRouter;