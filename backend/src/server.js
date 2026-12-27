import 'dotenv/config';
import app from './app.js';
import { verificarConexion, cerrarPool } from './config/database.js';

const port = Number(process.env.PORT || 3000);
let server;

async function iniciar() {
  try {
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error('PORT debe ser un número entre 1 y 65535.');
    }
    try {
      await verificarConexion();
      console.log('MySQL conectado correctamente');
    } catch (error) {
      console.error('No se pudo conectar a MySQL. Swagger seguirá disponible.');
      console.error('Código:', error?.code ?? 'desconocido');
      console.error('Mensaje:', error?.message ?? String(error));
      if (error?.code === 'ER_BAD_DB_ERROR') console.error('Importa database/schema.sql en la base indicada por DB_NAME.');
      if (error?.code === 'ER_ACCESS_DENIED_ERROR') console.error('Revisa DB_USER y DB_PASSWORD en backend/.env.');
      if (['ECONNREFUSED','ETIMEDOUT','ENOTFOUND'].includes(error?.code)) console.error('Revisa que MySQL esté activo y comprueba DB_HOST y DB_PORT.');
      if (process.env.REQUIRE_DB === 'true') throw error;
    }
    server = await new Promise((resolve, reject) => {
      const listener = app.listen(port, () => resolve(listener));
      listener.once('error', reject);
    });
    console.log(`API: http://localhost:${port}/api/v1`);
    console.log(`Swagger: http://localhost:${port}/api-docs`);
  } catch (error) {
    console.error('Error al iniciar:', error);
    if (error?.code === 'EADDRINUSE') console.error(`El puerto ${port} está ocupado. Detén el otro servidor o cambia PORT en .env.`);
    await cerrarPool().catch(() => {});
    process.exitCode = 1;
  }
}
iniciar();

async function detener() {
  if (server) await new Promise(resolve => server.close(resolve));
  await cerrarPool().catch(() => {});
}
process.once('SIGINT', () => { detener().finally(() => process.exit(0)); });
process.once('SIGTERM', () => { detener().finally(() => process.exit(0)); });
