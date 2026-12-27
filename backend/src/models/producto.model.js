import pool from '../config/database.js';

export async function obtenerProductos() {
  const [rows] = await pool.query(`
    SELECT p.id, p.nombre, p.descripcion, p.precio, p.imagen,
           p.disponible, p.destacado, c.nombre AS categoria
    FROM productos p
    JOIN categorias c ON c.id = p.categoria_id
    WHERE p.disponible = TRUE AND c.activo = TRUE
    ORDER BY p.id DESC
  `);
  return rows;
}

export async function obtenerProductoPorId(id) {
  const [rows] = await pool.execute(
    'SELECT * FROM productos WHERE id = ? AND disponible = TRUE', [id]
  );
  return rows[0];
}
