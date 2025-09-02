var express = require('express');
var servicioController = require('../controllers/servicioController');
var auth = require('../middlewares/authenticate')
var multiparty = require('connect-multiparty');
var path = multiparty({uploadDir: './uploads/servicios'});

var app = express.Router();

app.post('/registro_serviciobase_admin',[auth.auth,path],servicioController.registro_serviciobase_admin);
app.get('/listar_servicios_admin',auth.auth,servicioController.listar_servicios_admin);
app.get('/get_image_servicio/:img',servicioController.get_image_servicio);
app.get('/obtener_datos_servicio_admin/:id',auth.auth,servicioController.obtener_datos_servicio_admin);
app.put('/actualizar_serviciobase_admin/:id',[auth.auth,path],servicioController.actualizar_serviciobase_admin);

app.put('/cambiar_estado_servicio_admin/:id', auth.auth, servicioController.cambiar_estado_servicio_admin);
app.delete('/eliminar_servicio_admin/:id', auth.auth, servicioController.eliminar_servicio_admin);

module.exports = app;