# Restaurante — backend inicial

## Requisitos
- Node.js 20 o superior
- MySQL 8
- Terminal (PowerShell, CMD o bash)

## Instalación
1. Ejecutar `database/schema.sql` y después `database/seed.sql` desde MySQL Workbench o cliente MySQL. Ejecutar seed una sola vez en una base nueva.
2. Abrir terminal en `backend`.
3. Ejecutar `npm install`.
4. Copiar `.env.example` a `.env` y configurar usuario y contraseña de MySQL.
   PowerShell: `Copy-Item .env.example .env`
   CMD: `copy .env.example .env`
5. Ejecutar `npm run dev`.

## Probar
- http://localhost:3000/api/v1
- http://localhost:3000/api/v1/productos
- http://localhost:3000/api/v1/productos/1

## Estado
Incluye conexión, esquema, datos de prueba y consultas públicas de productos.
Autenticación, pedidos, reservas, CRUD administrativo y frontend quedan pendientes.
No se han probado las conexiones contra un servidor MySQL real.

## Swagger
Desde `backend`, ejecutar `npm install` y reiniciar el servidor.
Abrir http://localhost:3000/api-docs para la interfaz Swagger UI o http://localhost:3000/api-docs.json para el documento OpenAPI.
Se documentan únicamente las rutas implementadas: estado y consulta de productos.

## Corrección de arranque y Swagger
1. En PowerShell, desde la carpeta que contiene `backend`, ejecutar `cd .\\backend`.
2. Ejecutar `npm install` (instala también las dependencias de Swagger).
3. Copiar `.env.example` como `.env` si todavía no existe: `Copy-Item .env.example .env`. No sobrescribir un `.env` existente.
4. Revisar `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST` y `DB_PORT` según MySQL. No se incluyen credenciales reales.
5. Crear/importar la base con `../database/schema.sql` y `../database/seed.sql` desde `backend`. No borrar datos existentes.
6. Ejecutar `npm run dev`. Abrir `http://localhost:3000/api-docs`.
7. Por defecto Swagger puede abrir sin MySQL; los endpoints de productos requieren la base. Para exigir conexión antes de arrancar, configurar `REQUIRE_DB=true`.
8. Si el puerto 3000 está ocupado, cerrar el otro servidor o cambiar `PORT`.

La conexión con tu MySQL y la instalación de dependencias deben probarse en tu equipo. No se incluye `node_modules`.

## Swagger mejorado
- Interfaz filtrable, enlaces directos y duración de peticiones.
- Cuatro operaciones reales: estado, salud de MySQL, listado y detalle de productos.
- Ejemplos de éxito, lista vacía, ID inválido, producto no encontrado y base no disponible.
- Esquemas separados para listado y detalle, con campos reales.
- Validación de ID antes de consultar MySQL.
- `npm test` ejecuta una prueba básica HTTP; requiere dependencias instaladas.
- No se incluyen rutas ficticias de pedidos, reservas, autenticación ni administración.
