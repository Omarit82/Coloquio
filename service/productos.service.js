/*LOGICA DE NEGOCIO */
const repositorio = require('../repository/productos.repository.js');

const cargarProducto = async (producto) => {
    /*Lógica de validacion de producto
    Nombre no puede estar vacio
    Precio debe ser mayor o igual a 0
    Stock debe ser mayor o igual a 0
    Categoria no puede estar vacia
    */
    if ((!producto.nombre) || (producto.precio <= 0) || (producto.stock <= 0) || (!producto.categoria)) {  
        return null;
    }
    return await repositorio.cargarProducto(producto);
}

const obtenerTodos = async (categoria) => {
    return await repositorio.obtenerTodos(categoria);  
}

const obtenerPorId = async (id) => {
    return await repositorio.obtenerPorId(id);
}

const actualizarProducto = async (id, nuevo) => {
    /*Valido que el producto exista */
    const productoExistente = await repositorio.obtenerPorId(id);
    if (!productoExistente || productoExistente == null) {
        return null;
    }else{
        if((nuevo.nombre !== undefined && nuevo.nombre !== "") && (nuevo.precio !== undefined && nuevo.precio !== "") && (nuevo.stock !== undefined && nuevo.stock !== "") && (nuevo.categoria !== undefined && nuevo.categoria !== "")){
            return await repositorio.actualizarProducto(id, nuevo);
        }
        return undefined;
    }
}

const eliminarProducto = async (id) => {
    /*Valido que el producto exista */
    const productoExistente = await repositorio.obtenerPorId(id);
    if (!productoExistente || productoExistente == null) {
        throw new Error("Producto no encontrado");
    }
    return await repositorio.eliminarProducto(id);
}

module.exports = {
    cargarProducto,
    obtenerTodos,
    obtenerPorId,
    actualizarProducto,
    eliminarProducto
}