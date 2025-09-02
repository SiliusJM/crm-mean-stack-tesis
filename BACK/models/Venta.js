var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var VentaSchema = Schema({
    cliente: {type: Schema.ObjectId, ref: 'cliente', required: true},
    asesor: {type: Schema.ObjectId, ref: 'colaborador', required: true},
    origen: {type: String, required: true},
    monto: {type: Number, required: true},
    descuento: {type: Number, required: true},
    dia: {type: String, required: true},
    mes: {type: String, required: true},
    year: {type: String, required: true},
    estado: {type: String, required: true},
    cuotas: {type: Number, required: false},
    firma: {type: String, required: false},
    encuesta: {type: Boolean,default: false, required: false},
    date_firma: {type: Date, required: false},
    createdAt : {type : Date, default: Date.now, required: true},
});

module.exports = mongoose.model('venta', VentaSchema);