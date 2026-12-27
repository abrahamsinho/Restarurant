/**
 * @openapi
 * /:
 *   get:
 *     tags: [General]
 *     summary: Comprobar el estado de la API
 *     responses:
 *       '200':
 *         description: API disponible
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 version:
 *                   type: string
 */
