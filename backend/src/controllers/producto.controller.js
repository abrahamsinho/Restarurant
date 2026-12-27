import * as service from '../services/producto.service.js';

export async function listar(req, res, next) {
  try {
    res.json({success:true,message:'Productos obtenidos correctamente',data:await service.listarProductos()});
  } catch (error) { next(error); }
}

export async function obtener(req, res, next) {
  try {
    res.json({success:true,data:await service.buscarProducto(req.params.id)});
  } catch (error) { next(error); }
}
