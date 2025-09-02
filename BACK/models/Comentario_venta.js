var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var Comentario_ventaSchema = Schema({
    venta: {type: Schema.ObjectId, ref: 'venta', required: true},
    actividad: {type: String, required: true},
    createdAt : {type : Date, default: Date.now, required: true},
});

module.exports = mongoose.model('comentario_venta', Comentario_ventaSchema);