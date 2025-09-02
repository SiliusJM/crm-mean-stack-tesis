const express = require('express');
const router = express.Router();
const archivoController = require('../controllers/archivoController');

router.post('/cliente/:clienteId/archivos', archivoController.subirArchivos);
router.get('/cliente/:clienteId/archivos', archivoController.obtenerArchivosPorCliente);
router.get('/archivo/:archivoId', archivoController.descargarArchivo);

module.exports = router;