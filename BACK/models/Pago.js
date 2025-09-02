var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var PagoSchema = Schema({
    cliente: {type: Schema.ObjectId, ref: 'cliente', require: true},
    asesor: {type: Schema.ObjectId, ref: 'colaborador', require: true},

    venta: {type: Schema.ObjectId, ref: 'venta', require: true},
    venta_detalle: {type: Schema.ObjectId, ref: 'venta_detalle', require: true},

    tipo: {type: String, required: true},

    monto: {type: Number, required: true},
    origen: {type: String, required: true},
    metodo: {type: String, required: true},
    banco: {type: String, required: false},

    transaccion: {type: String, required: true},
    estado: {type: String,required: true},
    correlativo: {type: Number,required: true},

    fecha: {type: String, require: true},

    createdAt: {type: Date, default: Date.now, require: true},
},);


module.exports = mongoose.model('pago', PagoSchema);