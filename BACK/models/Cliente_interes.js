var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var Cliente_interesSchema = Schema({
    copiaCedula: {type: String, required: false},
    predios: {type: String, required: false},
    escrituras: {type: String, required: false},
    planos: {type: String, required: false},
});


module.exports = mongoose.model('cliente_interes', Cliente_interesSchema);