export function errorHandler(error, req, res, next) {
  console.error('Error de solicitud:', error);
  const dbCodes = ['ECONNREFUSED','ETIMEDOUT','ENOTFOUND','PROTOCOL_CONNECTION_LOST','ER_BAD_DB_ERROR','ER_ACCESS_DENIED_ERROR','ER_NO_SUCH_TABLE'];
  const dbError = dbCodes.includes(error?.code) || (typeof error?.code === 'string' && error.code.startsWith('ER_'));
  const status = dbError ? 503 : (error.status || 500);
  res.status(status).json({
    success: false,
    message: dbError ? 'Base de datos no disponible o no configurada correctamente.' : status === 500 ? 'Error interno del servidor' : error.message
  });
}
