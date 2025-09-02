var Cliente_tarea = require('../models/Cliente_tarea');
var socket = require('../socket');
var webPush = require('../push');
var Subscription = require('../models/Subscription');
const programmedTasks = new Set();
const schedule = require('node-schedule');


// Variable global para almacenar los jobs programados (evita duplicados)
const scheduledJobs = {};

// Función para listar tareas y programar notificaciones
const listar_tareas_asignadas_usuario = async function (req, res) {  
    if (req.user) {
        let asesorId = req.user.sub; 
        let tareas = await Cliente_tarea.find({
            asesor: asesorId, 
            estado: false  // Filtramos por tareas pendientes
        }).populate('cliente').sort({ createAt: -1 });

        res.status(200).send({ data: tareas }); 

        // Emitir evento de actualización de tareas a través de sockets
        const io = socket.getIo();
        io.emit('updateTasks', tareas);

        
    } else {
        res.status(403).send({ data: undefined, message: 'NoToken' });
    }
};

module.exports = {
    listar_tareas_asignadas_usuario
}
