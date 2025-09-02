var express = require('express');
var kpiController = require('../controllers/kpiController');
var auth = require('../middlewares/authenticate')
var multiparty = require('connect-multiparty');
var path = multiparty({uploadDir: './uploads/servicios'});

var app = express.Router();

app.get('/obtener_kpi_mensuales', auth.auth, kpiController.obtener_kpi_mensuales);
app.get('/kpi_prospectos_mensuales', auth.auth, kpiController.kpi_prospectos_mensuales);
app.get('/kpi_ventas_mensuales', auth.auth, kpiController.kpi_ventas_mensuales);
app.get('/kpi_prospectos_genero', auth.auth, kpiController.kpi_prospectos_genero);
app.get('/kpi_servicios', auth.auth, kpiController.kpi_servicios);
app.get('/kpi_asesores', auth.auth, kpiController.kpi_asesores);


module.exports = app;