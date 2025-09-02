var Venta = require('../models/Venta');
var Pago = require('../models/Pago');
var Cliente = require('../models/Cliente');
var Venta_detalle = require('../models/Venta_detalle');
var Comentario_venta = require('../models/Comentario_venta');
var fs = require('fs');
var handlebars = require('handlebars');
var ejs = require('ejs');
var nodemailer = require('nodemailer');
var smtpTransport = require('nodemailer-smtp-transport');
var path = require('path');
require('dotenv').config();

var moment = require('moment');

const generar_venta_admin = async (req, res) => {
    if (req.user) {
        let today = new Date();
        let data = req.body;    
        data.asesor = req.user.sub;    
        data.dia = today.getDate();
        data.mes = today.getMonth() + 1;
        data.year = today.getFullYear();
        data.estado = 'En Proceso';

        let venta = await Venta.create(data);

        for(item of data.detalles){
            item.asesor = req.user.sub;
            item.cliente = data.cliente;
            item.venta = venta._id;
            item.dia = today.getDate();
            item.mes = today.getMonth() + 1;
            item.year = today.getFullYear();

            await Venta_detalle.create(item);
        }

        generar_actividad_venta(venta._id, 'Venta generada por '+req.user.nombres+' '+req.user.apellidos);

        // Actualizar el tipo de cliente de prospecto a cliente
        await Cliente.updateOne(
            { _id: data.cliente },
            { $set: { tipo: 'cliente' } }
        );
        enviar_orden_venta(venta._id);
        res.status(200).send({data: venta, message: 'VentaGenerada'});
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const obtener_ventas_hoy = async (req, res) => {
    if (req.user) {
        let today = new Date();
        let dia = today.getDate();
        let mes = today.getMonth() + 1;
        let year = today.getFullYear();

        let ventas = await Venta.find({
            dia: dia, 
            mes: mes, 
            year: year
        }).populate('cliente').populate('asesor').sort({createdAt: 1});

        res.status(200).send({data: ventas});
        
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const obtener_ventas_fechas = async (req, res) => {
    if (req.user) {
        let inicio = req.params['inicio'];
        let hasta = req.params['hasta'];
        let asesor = req.params['asesor'];
        let ventas = [];

        if (asesor == 'Todos') {
            ventas = await Venta.find({
                createdAt: {
                    $gte: new Date(inicio+'T00:00:00'),
                    $lt: new Date(hasta+'T23:59:59')
                },
            }).populate('cliente').populate('asesor').sort({createdAt: 1});
        }else{
            ventas = await Venta.find({
                createdAt: {
                    $gte: new Date(inicio+'T00:00:00'),
                    $lt: new Date(hasta+'T23:59:59')
                },
                asesor: asesor
            }).populate('cliente').populate('asesor').sort({createdAt: 1});
        }

        

        res.status(200).send({data: ventas});
        
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const obtener_ventas_este_mes = async (req, res) => {
    if (req.user) {
        let today = new Date();
        let firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
        let lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);

        let ventas = await Venta.find({
            createdAt: {
                $gte: firstDay,
                $lt: lastDay
            }
        }).populate('cliente').populate('asesor').sort({createdAt: 1});

        res.status(200).send({data: ventas});
    } else {
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const obtener_venta_admin = async (req, res) => {
    if (req.user) {
        let id = req.params['id'];

        try {
            let venta = await Venta.findById({_id:id}).populate('cliente').populate('asesor');
            let detalles = await Venta_detalle.find({venta:id}).populate('servicio');

            res.status(200).send({data: venta, detalles: detalles});
        } catch (error) {
            res.status(200).send({data: undefined});
        }
        
        
        
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const firmar_venta_admin = async (req, res) => {
    if (req.user) {
        let id = req.params['id'];
        let data = req.body;
        await Venta.findByIdAndUpdate({_id:id},{
            firma: data.firma,
            date_firma: Date.now()
        })
        generar_actividad_venta(id, 'El cliente firmó el contrato');
        res.status(200).send({data: true});

    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const cancelar_venta_admin = async (req, res) => {
    if (req.user) {
        if (req.user.rol == 'Administrador') {
            let id = req.params['id'];

            let venta = await Venta.findByIdAndUpdate({_id:id},{
                estado: 'Cancelado'
            })

            await Venta_detalle.updateMany({venta:id},{
                estado: 'Cancelado'
            });

            await Pago.updateMany({venta:id},{
                estado: 'Cancelado'
            });
            generar_actividad_venta(id, 'Venta cancelada por '+req.user.nombres + ' ' +req.user.apellidos);
            res.status(200).send({data: venta});

        }else{
            res.status(200).send({data:undefined, message: 'No tienes permisos para esto'});
        }
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const obtener_comentarios_venta_admin = async (req, res) => {
    if (req.user) {
        let id = req.params['id'];
        let comentarios = await Comentario_venta.find({venta:id}).sort({createdAt: -1});
        res.status(200).send({data: comentarios});

    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}



/////////////////////////////////////////////////////////////////////////////////////

const send_invoice = async function(req,res){
    if (req.user) {
        let id = req.params['id'];
        enviar_orden_venta(id);
        generar_actividad_venta(id, 'Se reenvió la orden de compra - '+req.user.nombres+' '+req.user.apellidos);
        res.status(200).send({data:true});
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }

   
}

const enviar_orden_venta = async function (id) {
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
    
    //OBTENER VENTA
    let venta = await Venta.findById({_id:id}).populate('cliente').populate('asesor');
    let detalles = await Venta_detalle.find({venta:id}).populate('servicio');
    let createdAt = moment(venta.createdAt).format('DD/MM/YYYY');
    
    readHTMLFile(process.cwd() + '/mails/invoice-venta.html', (err, html)=>{
                            
        let rest_html = ejs.render(html, {venta: venta, detalles: detalles, createdAt: createdAt});
    
        var template = handlebars.compile(rest_html);
        var htmlToSend = template({op:true});
    
        var mailOptions = {
            from: process.env.USER_SMTP,
            to: venta.cliente.email,
            subject: 'Orden de compra',
            html: htmlToSend
        };
      
        transporter.sendMail(mailOptions, function(error, info){
            if (!error) {
                console.log('Email sent: ' + info.response);
            }
        });
    
    });
  }

  const generar_actividad_venta = async function(venta,actividad) {
    await Comentario_venta.create({
        venta: venta,
        actividad: actividad
    });
  }

module.exports = {
    generar_venta_admin,
    send_invoice,
    obtener_ventas_hoy,
    obtener_ventas_fechas,
    obtener_ventas_este_mes,
    obtener_venta_admin,
    firmar_venta_admin,
    cancelar_venta_admin,
    obtener_comentarios_venta_admin
}