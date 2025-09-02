var Venta = require('../models/Venta');
var Pago = require('../models/Pago');
var Venta_detalle = require('../models/Venta_detalle');
var Comentario_venta = require('../models/Comentario_venta');

const obtener_venta_pagos_admin = async (req, res) => {
    if (req.user) {
        let id = req.params['id'];

        try {
            let pagos = await Pago.find({venta:id}).populate({
                path: 'venta_detalle',
                populate: {
                    path: 'servicio'
                }
            });
            res.status(200).send({data: pagos});
        } catch (error) {
            res.status(200).send({data: undefined});
        }
        
        
        
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const crear_pago_admin = async (req, res) => {
    if (req.user) {
        let data = req.body;
        data.asesor = req.user.sub;
        data.estado = 'Aprobado';
        data.venta_detalle = data.destino_pago;

        let pagos = await Pago.find().sort({createdAt:-1});

        if(pagos.length == 0){
            data.correlativo = 1;
            let pago = await Pago.create(data);
            generar_actividad_venta(data.venta, 'Se realizó un pago de $/'+data.monto+' por '+data.metodo);
            res.status(200).send({data: pago});
        }else{
            let last_correlativo = pagos[0].correlativo;
            data.correlativo = last_correlativo + 1;
            let pago = await Pago.create(data);
            generar_actividad_venta(data.venta, 'Se realizó un pago de $/'+data.monto+' por '+data.metodo);
            res.status(200).send({data: pago});
        }
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const generar_actividad_venta = async function(venta,actividad) {
    await Comentario_venta.create({
        venta: venta,
        actividad: actividad
    });
  }

module.exports = {
    obtener_venta_pagos_admin,
    crear_pago_admin
}