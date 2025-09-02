var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var ServicioSchema = Schema({
    titulo: {type: String, required: true},
    descripcion: {type: String, required: false},
    slug: {type: String, required: true},
    precio: {type: Number, required: true},
    banner: {type: String, required: true},
    estado: {type: Boolean, default: true, required: true},
    createdAt : {type : Date, default: Date.now, require : true},
});

module.exports = mongoose.model('servicio', ServicioSchema);