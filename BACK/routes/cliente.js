var express = require('express');
var clienteController = require('../controllers/clienteController');
var auth = require('../middlewares/authenticate');
var multiparty = require('connect-multiparty');

var pathPredios = multiparty({ uploadDir: './uploads/predios' });
var pathCopiaCedula = multiparty({ uploadDir: './uploads/copiaCedula' });
var pathEscrituras = multiparty({ uploadDir: './uploads/escrituras' });
var pathPlanos = multiparty({ uploadDir: './uploads/planos' });

var app = express.Router();

// Configurar la ruta para servir archivos estáticos
app.use('/uploads', express.static('uploads'));

app.post('/registro_cliente_admin', [auth.auth, pathPredios, pathCopiaCedula, pathEscrituras, pathPlanos], (req, res) => {
    if (req.files) {
        console.log('Archivos procesados:', req.files);
    } else {
        console.log('No se procesaron archivos.');
    }

    console.log('Datos del formulario:', req.body); // Datos del formulario
    clienteController.registro_cliente_admin(req, res);
});

// Otras rutas
app.get('/listar_clientes_admin/:filtro', auth.auth, clienteController.listar_clientes_admin);
app.get('/obtener_datos_cliente_admin/:id', auth.auth, clienteController.obtener_datos_cliente_admin);
app.put('/editar_cliente_admin/:id', [auth.auth, pathPredios, pathCopiaCedula, pathEscrituras, pathPlanos], (req, res) => {
    if (req.files) {
        console.log('Archivos procesados:', req.files);
    } else {
        console.log('No se procesaron archivos.');
    }

    console.log('Datos del formulario:', req.body); // Datos del formulario
    clienteController.editar_cliente_admin(req, res);
});
app.get('/listar_clientes_modal_admin/:filtro', auth.auth, clienteController.listar_clientes_modal_admin);
app.get('/listar_ultimos_clientes', auth.auth, clienteController.listar_ultimos_clientes);
app.put('/cambiar_estado_cliente_admin/:id', auth.auth, clienteController.cambiar_estado_cliente_admin);
app.get('/generar_token_encuesta_admin/:venta/:cliente', auth.auth, clienteController.generar_token_encuesta_admin);
app.post('/enviar_encuesta_admin', clienteController.enviar_encuesta_admin);

app.get('/obtener_encuesta_cliente_admin/:id', auth.auth, clienteController.obtener_encuesta_cliente_admin);
module.exports = app;