const express = require('express')
const router = express.Router()
const notaController = require('../controllers/notaController')

/**
 * @swagger
 * components:
 *   schemas:
 *     Nota:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: ID de la nota
 *           example: 65f1a2b3c4d5e6f789012345
 *         titulo:
 *           type: string
 *           description: Título de la nota
 *           example: Mi primera nota
 *         descripcion:
 *           type: string
 *           description: Contenido de la nota
 *           example: Este es el contenido
 *         fecha:
 *           type: string
 *           format: date-time
 *           description: Fecha de creación
 *           example: 2026-02-26T10:00:00.000Z
 *
 *     NotaInput:
 *       type: object
 *       required:
 *         - titulo
 *         - descripcion
 *       properties:
 *         titulo:
 *           type: string
 *           example: Mi nota
 *         descripcion:
 *           type: string
 *           example: Contenido de la nota
 */

/**
 * @swagger
 * tags:
 *   name: Notas
 *   description: API para gestión de notas
 */

/**
 * @swagger
 * /api/notas:
 *   post:
 *     summary: Crear una nota
 *     tags: [Notas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NotaInput'
 *     responses:
 *       200:
 *         description: Nota creada correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Nota'
 *       500:
 *         description: Error en el servidor
 */
router.post('/notas', notaController.crearNota)

/**
 * @swagger
 * /api/notas:
 *   get:
 *     summary: Obtener todas las notas
 *     tags: [Notas]
 *     responses:
 *       200:
 *         description: Lista de notas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Nota'
 *       500:
 *         description: Error en el servidor
 */
router.get('/notas', notaController.obtenerNotas)

/**
 * @swagger
 * /api/notas/{id}:
 *   put:
 *     summary: Actualizar una nota
 *     tags: [Notas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la nota
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NotaInput'
 *     responses:
 *       200:
 *         description: Nota actualizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Nota'
 *       404:
 *         description: Nota no encontrada
 *       500:
 *         description: Error en el servidor
 */
router.put('/notas/:id', notaController.actualizarNota)

/**
 * @swagger
 * /api/notas/{id}:
 *   delete:
 *     summary: Eliminar una nota
 *     tags: [Notas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la nota
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Nota eliminada
 *         content:
 *           application/json:
 *             example:
 *               msg: Nota eliminada
 *       404:
 *         description: Nota no encontrada
 *       500:
 *         description: Error en el servidor
 */
router.delete('/notas/:id', notaController.eliminarNota)

module.exports = router