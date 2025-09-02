var Cliente_llamada = require('../models/Cliente_llamada');
var Cliente_correo = require('../models/Cliente_correo');
var Cliente_tarea = require('../models/Cliente_tarea');
var Cliente_actividad = require('../models/Cliente_actividad');
var Cliente = require('../models/Cliente');
var socket = require('../socket');
var Subscription = require('../models/Subscription');
var webPush = require('web-push');

var fs = require('fs');
var handlebars = require('handlebars');
var ejs = require('ejs');
var nodemailer = require('nodemailer');
var smtpTransport = require('nodemailer-smtp-transport');
var path = require('path');

const crear_llamada_prospeccion_admin = async function (req, res) {  
    if (req.user) {
        let data = req.body;

        // Crear la llamada en la base de datos
        let llamada = await Cliente_llamada.create(data);

        // Crear la actividad de prospección asociada
        await crear_actividad_prospeccion_admin(
            'Llamada', // Tipo de actividad
            'Se realizó una llamada con el asunto ' + llamada.resultado, // Descripción de la actividad
            llamada.asesor, // Asesor (debería ser un ObjectId, ya que lo estás obteniendo de llamada)
            llamada.cliente // Cliente (debería ser un ObjectId, también obtenido de llamada)
        );

        // Responder con la llamada creada
        res.status(200).send({data: llamada});   
    } else {
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}


const listar_llamadas_prospeccion_admin = async function (req, res) {  
    if (req.user) {
        let id = req.params['id'];
        let llamadas = await Cliente_llamada.find({cliente: id}).populate('asesor').sort({createAt: -1});
        res.status(200).send({data: llamadas}); 

        }else{
            res.status(403).send({data: undefined, message: 'NoToken'});
        }
}

////////////////////////////////////////////////////////

const crear_tarea_prospeccion_admin = async function (req, res) {  
    if (req.user) {
        const io = socket.getIo();
        let data = req.body;

        // 1. Crear la tarea en la base de datos
        let tarea = await Cliente_tarea.create(data);

        // 2. Enviar notificación push al asesor asignado
        try {
            const subscriptions = await Subscription.find({ userId: tarea.asesor });
            
            // Crear payload de la notificación
            const payload = JSON.stringify({
                title: '🎯 Nueva tarea asignada',
                body: `Tienes una nueva tarea para el ${tarea.fecha} a las ${tarea.hora}`,
                icon: '/assets/media/logos/logo_ria_2.png'
            });

            // Enviar notificaciones a todos los dispositivos registrados
            subscriptions.forEach(async (sub) => {
                try {
                    await webPush.sendNotification(sub.subscription, payload);
                } catch (error) {
                    // Eliminar suscripción si es inválida
                    if (error.statusCode === 410) {
                        await Subscription.findByIdAndDelete(sub._id);
                    }
                    console.error('Error enviando notificación:', error);
                }
            });
        } catch (error) {
            console.error('Error en notificación:', error);
        }

        // 3. Crear actividad de prospección
        await crear_actividad_prospeccion_admin(
            'Tarea',
            'Se asignó una tarea con el título ' + tarea.tarea,
            tarea.asesor,
            tarea.cliente
        );

        // 4. Obtener y emitir tareas actualizadas
        let tareas = await Cliente_tarea.find({
            asesor: tarea.asesor,
            estado: false
        }).populate('cliente').sort({ createAt: -1 });

        io.emit('updateTasks', tareas);

        res.status(200).send({data: tarea});   
    } else {
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}


const listar_tareas_prospeccion_admin = async function (req, res) {  
    if (req.user) {
        let id = req.params['id'];
        let tareas = await Cliente_tarea.find({cliente: id}).populate('asesor').populate('marca_asesor').sort({createAt: -1});
        res.status(200).send({data: tareas}); 

        }else{
            res.status(403).send({data: undefined, message: 'NoToken'});
        }
}

const listar_actividades_prospeccion_admin = async function (req, res) {  
    if (req.user) {
        let id = req.params['id'];
        let actividades = await Cliente_actividad.find({cliente: id}).populate('asesor').sort({createAt: -1});
        res.status(200).send({data: actividades}); 

        }else{
            res.status(403).send({data: undefined, message: 'NoToken'});
        }
}

////////////////////////////////

const crear_actividad_prospeccion_admin = async function (tipo, actividad, asesor, cliente) {  
    let data = {
        tipo: tipo,
        actividad: actividad,
        asesor: asesor,
        cliente: cliente,
    }
    await Cliente_actividad.create(data);
}


const marcar_tarea_prospeccion_admin = async function (req, res) {  
    if (req.user) {
        const io = socket.getIo();
        let id = req.params['id'];
        let tarea = await Cliente_tarea.findByIdAndUpdate({_id: id}, {
            estado: true,
            marca_asesor: req.user.sub
        }, { new: true });

        if (tarea) {
            // Obtener las tareas actualizadas
            let asesorId = req.user.sub;
            let tareas = await Cliente_tarea.find({
                asesor: asesorId,
                tipo: 'Llamada',
                estado: false
            }).populate('cliente').sort({ createAt: -1 });

            // Emitir evento de actualización de tareas
            io.emit('updateTasks', tareas);

            res.status(200).send({data: tarea});
        } else {
            res.status(404).send({ message: 'Tarea no encontrada' });
        }
    } else {
        res.status(403).send({ data: undefined, message: 'NoToken' });
    }
}


////////////////////////////////////////////////////////
const crear_correo_prospeccion_admin = async function (req, res) {  
    if (req.user) {
        let data = req.body;

        // Buscar el cliente
        let cliente = await Cliente.findById({_id: data.cliente});
        
        // Enviar el correo
        envio_correo_prospeccion(cliente.nombres + ' ' + cliente.apellidos, data.asunto, cliente.email, data.contenido);
        
        // Crear el correo en la base de datos
        let correo = await Cliente_correo.create(data);

        // Llamar a la función de creación de actividad
        await crear_actividad_prospeccion_admin(
            'Correo', // Tipo de actividad
            'Se envió un correo con el asunto ' + correo.asunto, // Descripción de la actividad
            correo.asesor, // Asesor (debería ser un ObjectId, ya que lo estás obteniendo de correo)
            correo.cliente // Cliente (debería ser un ObjectId, también obtenido de correo)
        );
        
        res.status(200).send({data: correo});   
    } else {
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}


const listar_correos_prospeccion_admin = async function (req, res) {  
    if (req.user) {
        let id = req.params['id'];
        let correos = await Cliente_correo.find({cliente: id}).populate('asesor').sort({createAt: -1});
        res.status(200).send({data: correos}); 

        }else{
            res.status(403).send({data: undefined, message: 'NoToken'});
        }
}

////////////////////////////////////////

const envio_correo_prospeccion = async function (cliente, asunto, email, contenido) {
    var readHTMLFile = function(path, callback) {
        fs.readFile(path, {encoding: 'utf-8'}, function (err, html) {
            if (err) {
                throw err;
                callback(err);
            }
            else {
                callback(null, html);
            }
        });
    };
    
    var transporter = nodemailer.createTransport(smtpTransport({
        service: 'gmail',
        host: 'smtp.gmail.com',
        auth: {
            user: process.env.USER_SMTP,
            pass: process.env.PASS_SMTP
        }
    }));
    
    
    readHTMLFile(process.cwd() + '/mails/mail_message.html', (err, html)=>{
                            
        let rest_html = ejs.render(html, { 
            cliente: cliente,
            asunto: asunto, 
            email: email, 
            contenido: contenido,
        });
    
        var template = handlebars.compile(rest_html);
        var htmlToSend = template({op:true});
    
        var mailOptions = {
            from: process.env.USER_SMTP,
            to: email,
            subject: asunto,
            html: htmlToSend
        };
      
        transporter.sendMail(mailOptions, function(error, info){
            if (!error) {
                console.log('Email sent: ' + info.response);
            }
        });
    
    });
  }

  




module.exports = {
    crear_llamada_prospeccion_admin,
    listar_llamadas_prospeccion_admin,
    crear_correo_prospeccion_admin,
    listar_correos_prospeccion_admin,
    crear_tarea_prospeccion_admin,
    listar_tareas_prospeccion_admin,
    marcar_tarea_prospeccion_admin,
    crear_actividad_prospeccion_admin,
    listar_actividades_prospeccion_admin
}
