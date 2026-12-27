import { fileURLToPath } from 'node:url';
import swaggerJSDoc from 'swagger-jsdoc';

const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'API Restaurante',
      version: '1.0.0',
      description: 'API pública del restaurante. Todos los ejemplos son ilustrativos. Los precios son valores decimales sin símbolo de moneda.'
    },
    servers: [{ url: '/api/v1', description: 'Servidor actual' }],
    tags: [
      { name: 'General', description: 'Estado de la API' },
      { name: 'Productos', description: 'Consulta pública de productos' }
    ]
  },
  apis: [fileURLToPath(new URL('../docs/*.yaml', import.meta.url))]
});
export default swaggerSpec;
