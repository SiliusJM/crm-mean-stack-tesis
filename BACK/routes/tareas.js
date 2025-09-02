var express = require('express');
var tareasController = require('../controllers/tareasController');
var api = express.Router();
var auth = require('../middlewares/authenticate');

api.get('/listar_tareas_asignadas_usuario', auth.auth, tareasController.listar_tareas_asignadas_usuario);

module.exports = api;