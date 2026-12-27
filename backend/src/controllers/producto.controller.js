import * as service from '../services/producto.service.js';

export async function listar(req, res, next) {
  try {
    res.json({success:true,message:'Productos obtenidos correctamente',data:await service.listarProductos()});
  } catch (error) { next(error); }
}

export async function obtener(req, res, next) {
  try {
    const id = req.params.id;
    if (!/^[1-9]\\d*$/.test(id) || Number(id) > 2147483647) {
      return res.status(400).json({success:false,message:'El ID debe ser un entero entre 1 y 2147483647'});
    }
    res.json({success:true,data:await service.buscarProducto(id)});
  } catch (error) { next(error); }
}
