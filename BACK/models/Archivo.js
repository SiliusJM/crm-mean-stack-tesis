const mongoose = require('mongoose');

const ArchivoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  ruta: {
    type: String,
    required: true
  },
  tipo: {
    type: String,
    required: true
  },
  cliente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Cliente',
    required: true
  },
  fechaSubida: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Archivo', ArchivoSchema);