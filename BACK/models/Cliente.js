var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var ClienteSchema = Schema({
    nombres: { type: String, required: true },
    apellidos: { type: String, required: true },
    email: { type: String, required: false },
    fullnames: { type: String, required: true },
    telefono: { type: String, required: true },
    tipo: { type: String, default: 'Prospecto', required: true },
    verify: { type: Boolean, default: false, required: true },
    estado: { type: Boolean, default: true, required: true },
    typeService: { type: String, required: true },
    n_doc: { type: String, required: false },
    pais: { type: String, required: false },
    ciudad: { type: String, required: false },
    asesor: { type: Schema.ObjectId, ref: 'colaborador', required: false },
    codigoCatastral: { type: String, required: false },
    copiaCedula: { type: String, required: false },
    predios: { type: String, required: false },
    escrituras: { type: String, required: false },
    planos: { type: String, required: false },
    numeroCedula: { type: String, required: false },
    canal: { type: String, required: true },
    fecha_creacion: { type: String, required: false }, // Fecha de creación manual
    cuentaMunicipalUsuario: { type: String, required: false },
    cuentaMunicipalContrasena: { type: String, required: false },
    genero: { type: String, required: false },
    seguimiento: { type: Boolean, default: true, required: true },
}, { timestamps: true }); // Opcional: timestamps para createdAt y updatedAt

module.exports = mongoose.model('cliente', ClienteSchema);