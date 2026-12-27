import * as model from '../models/producto.model.js';

export const listarProductos = () => model.obtenerProductos();

export async function buscarProducto(id) {
  const producto = await model.obtenerProductoPorId(id);
  if (!producto) {
    const error = new Error('Producto no encontrado');
    error.status = 404;
    throw error;
  }
  return producto;
}
