import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';
import { verificarConexion } from './config/database.js';
import productoRoutes from './routes/producto.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN }));
app.use(express.json());
app.get('/api-docs.json', (req, res) => res.json(swaggerSpec));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, { customSiteTitle: 'Restaurante | API', swaggerOptions: { docExpansion: 'list', displayRequestDuration: true, filter: true, deepLinking: true } }));
app.use('/uploads', express.static('uploads'));
app.get('/api/v1', (req, res) => res.json({
  success: true, message: 'API del restaurante funcionando', version: '1.0.0'
}));
app.get('/api/v1/salud', async (req, res) => {
  try {
    await verificarConexion();
    res.json({success:true,estado:'ok',baseDatos:'conectada'});
  } catch {
    res.status(503).json({success:false,estado:'degradado',baseDatos:'no disponible'});
  }
});
app.use('/api/v1/productos', productoRoutes);
app.use((req, res) => res.status(404).json({success:false,message:'Ruta no encontrada'}));
app.use(errorHandler);
export default app;
