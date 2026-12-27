import { fileURLToPath } from 'node:url';
import swaggerJSDoc from 'swagger-jsdoc';

const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'API Restaurante',
      version: '1.0.0',
      description: 'Documentación del backend del restaurante'
    },
    servers: [{ url: '/api/v1', description: 'Servidor actual' }],
    tags: [
      { name: 'General', description: 'Estado de la API' },
      { name: 'Productos', description: 'Consulta pública de productos' }
    ],
    components: {
      schemas: {
        Producto: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            nombre: { type: 'string', example: 'Hamburguesa clásica' },
            descripcion: { type: 'string', nullable: true },
            precio: { type: 'string', example: '18000.00', description: 'Valor decimal devuelto como texto por MySQL' },
            imagen: { type: 'string', nullable: true },
            disponible: { type: 'integer', enum: [0, 1] },
            destacado: { type: 'integer', enum: [0, 1] },
            categoria: { type: 'string', example: 'Hamburguesas' }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Producto no encontrado' }
          }
        }
      }
    }
  },
  apis: [fileURLToPath(new URL('../routes/*.js', import.meta.url)), fileURLToPath(new URL('../docs/*.js', import.meta.url))]
});
export default swaggerSpec;
