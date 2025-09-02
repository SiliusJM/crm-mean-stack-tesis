var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var Venta_detalleSchema = Schema({
    cliente: {type: Schema.ObjectId, ref: 'cliente', required: true},
    asesor: {type: Schema.ObjectId, ref: 'colaborador', required: true},
    venta: {type: Schema.ObjectId, ref: 'venta', required: true},
    servicio: {type: Schema.ObjectId, ref: 'servicio', required: true},
    precio: {type: Number, required: true},
    estado: {type: String, required: true},
    descuento_tipo: {type: String, required: false},
    descuento_valor: {type: Number, required: false},
    createdAt : {type : Date, default: Date.now, required: true},
});

module.exports = mongoose.model('venta_detalle', Venta_detalleSchema);