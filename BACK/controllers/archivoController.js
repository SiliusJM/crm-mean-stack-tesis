const Archivo = require('../models/Archivo');
const path = require('path');
const fs = require('fs');

exports.subirArchivos = async (req, res) => {
  try {
    if (!req.files || Object.keys(req.files).length === 0) {
      return res.status(400).json({ mensaje: 'No se subió ningún archivo' });
    }

    const clienteId = req.params.clienteId;
    const archivosSubidos = Array.isArray(req.files.archivos) ? req.files.archivos : [req.files.archivos];
    const resultados = [];

    // Crear directorio para el cliente si no existe
    const directorioCliente = path.join(__dirname, '../uploads', clienteId);
    if (!fs.existsSync(directorioCliente)) {
      fs.mkdirSync(directorioCliente, { recursive: true });
    }

    for (const archivo of archivosSubidos) {
      const extension = path.extname(archivo.name);
      const nombreArchivo = `${Date.now()}-${archivo.name}`;
      const rutaArchivo = path.join(directorioCliente, nombreArchivo);
      
      // Mover el archivo al directorio
      await archivo.mv(rutaArchivo);
      
      // Guardar referencia en la base de datos
      const nuevoArchivo = new Archivo({
        nombre: archivo.name,
        ruta: `/uploads/${clienteId}/${nombreArchivo}`,
        tipo: extension.substring(1),
        cliente: clienteId
      });
      
      await nuevoArchivo.save();
      resultados.push(nuevoArchivo);
    }
    
    res.status(200).json({
      mensaje: 'Archivos subidos correctamente',
      archivos: resultados
    });
  } catch (error) {
    console.error('Error al subir archivos:', error);
    res.status(500).json({ mensaje: 'Error al subir archivos', error: error.message });
  }
};

exports.obtenerArchivosPorCliente = async (req, res) => {
  try {
    const clienteId = req.params.clienteId;
    const archivos = await Archivo.find({ cliente: clienteId });
    
    res.status(200).json({ archivos });
  } catch (error) {
    console.error('Error al obtener archivos:', error);
    res.status(500).json({ mensaje: 'Error al obtener archivos', error: error.message });
  }
};

exports.descargarArchivo = async (req, res) => {
  try {
    const archivoId = req.params.archivoId;
    const archivo = await Archivo.findById(archivoId);
    
    if (!archivo) {
      return res.status(404).json({ mensaje: 'Archivo no encontrado' });
    }
    
    const rutaCompleta = path.join(__dirname, '..', archivo.ruta);
    
    if (!fs.existsSync(rutaCompleta)) {
      return res.status(404).json({ mensaje: 'Archivo no encontrado en el servidor' });
    }
    
    // Para archivos PDF, enviar para visualización
    if (archivo.tipo === 'pdf') {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `inline; filename="${archivo.nombre}"`);
    } else {
      // Para otros tipos, configurar como descarga
      res.setHeader('Content-Disposition', `attachment; filename="${archivo.nombre}"`);
    }
    
    res.sendFile(rutaCompleta);
  } catch (error) {
    console.error('Error al descargar archivo:', error);
    res.status(500).json({ mensaje: 'Error al descargar archivo', error: error.message });
  }
};