var express = require('express');
var colaboradorController = require('../controllers/colaboradorController');
var auth = require('../middlewares/authenticate')

var app = express.Router();

app.post('/registro_colaborador_admin',auth.auth, colaboradorController.registro_colaborador_admin);
app.post('/login_admin', colaboradorController.login_admin);
app.get('/listar_colaboradores_admin',auth.auth, colaboradorController.listar_colaboradores_admin);

app.put('/cambiar_estado_colaborador_admin/:id', auth.auth, colaboradorController.cambiar_estado_colaborador_admin);
app.get('/obtener_datos_colaborador_admin/:id', auth.auth, colaboradorController.obtener_datos_colaborador_admin);
app.put('/editar_colaborador_admin/:id', auth.auth, colaboradorController.editar_colaborador_admin);
app.get('/listar_asesores_admin',auth.auth, colaboradorController.listar_asesores_admin);
app.delete('/eliminar_colaborador_admin/:id', auth.auth, colaboradorController.eliminar_colaborador_admin);

app.post('/cambiar_contrasena_colaborador/:id', auth.auth, colaboradorController.cambiar_contrasena_colaborador);
app.post('/cambiar_pass', auth.auth, colaboradorController.cambiar_pass);

module.exports = app;