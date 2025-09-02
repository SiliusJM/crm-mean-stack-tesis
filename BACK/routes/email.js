var express = require('express');
var emailController = require('../controllers/emailController');
var auth = require('../middlewares/authenticate');
var app = express.Router();

app.get('/obtener_listas_contactos',auth.auth,emailController.obtener_listas_contactos);
app.post('/registrar_lista_contacto',auth.auth,emailController.registrar_lista_contacto);
app.post('/importar_contactos',auth.auth,emailController.importar_contactos);
app.get('/obtener_contacto_lista/:id',auth.auth,emailController.obtener_contacto_lista);
app.delete('/eliminar_lista_contact/:id',auth.auth,emailController.eliminar_lista_contact);
app.get('/obtener_camapigns',auth.auth,emailController.obtener_camapigns);

app.post('/crear_camapigns',auth.auth,emailController.crear_camapigns);
app.post('/send_email_campaigns',auth.auth,emailController.send_email_campaigns);

app.delete('/eliminar_campaign/:id',auth.auth,emailController.eliminar_campaign);

module.exports = app;