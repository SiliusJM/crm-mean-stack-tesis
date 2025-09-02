var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var Encuesta_satisfaccionSchema = Schema({
    cliente: {type: Schema.ObjectId, ref: 'cliente', required: true},
    asesor: {type: Schema.ObjectId, ref: 'colaborador', required: true},
    venta: {type: Schema.ObjectId, ref: 'venta', required: true},
    pregunta_1: {type: String, required: true},
    pregunta_2: {type: String, required: true},
    pregunta_3: {type: String, required: true},
    pregunta_4: {type: String, required: true},
    pregunta_5: {type: String, required: true},
    pregunta_6: {type: String, required: true},
});

module.exports = mongoose.model('encuesta_satisfaccion', Encuesta_satisfaccionSchema);