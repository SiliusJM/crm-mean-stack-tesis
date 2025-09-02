var express = require('express');
var ventaController = require('../controllers/ventaController');
var auth = require('../middlewares/authenticate');
var app = express.Router();

app.post('/generar_venta_admin',auth.auth,ventaController.generar_venta_admin);
app.get('/obtener_ventas_hoy',auth.auth,ventaController.obtener_ventas_hoy);
app.get('/obtener_ventas_este_mes',auth.auth,ventaController.obtener_ventas_este_mes);
app.get('/obtener_ventas_fechas/:inicio/:hasta/:asesor',auth.auth,ventaController.obtener_ventas_fechas);
app.get('/send_invoice/:id',auth.auth,ventaController.send_invoice);
app.get('/obtener_venta_admin/:id',auth.auth,ventaController.obtener_venta_admin);
app.put('/firmar_venta_admin/:id',auth.auth,ventaController.firmar_venta_admin);
app.get('/cancelar_venta_admin/:id',auth.auth,ventaController.cancelar_venta_admin);

app.get('/obtener_comentarios_venta_admin/:id',auth.auth,ventaController.obtener_comentarios_venta_admin);

module.exports = app;