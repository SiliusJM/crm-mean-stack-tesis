var Cliente = require('../models/Cliente');
var Venta = require('../models/Venta');
var Encuesta_satisfaccion = require('../models/Encuesta_satisfaccion');
var Comentario_venta = require('../models/Comentario_venta');
var bcrypt = require('bcrypt-nodejs');
const fs = require('fs');
const path = require('path');
var jwt = require('jwt-simple');
var moment = require('moment');

const registro_cliente_admin = async function (req, res) {
  if (req.user) {
    let data = req.body;

    try {
      if (!data.fecha_creacion) {
        const date = new Date();
        const offset = -5; // GMT-5
        const localDate = new Date(date.getTime() + offset * 60 * 60 * 1000);
        data.fecha_creacion = localDate.toISOString().replace('T', ' ').substring(0, 19);
    }

      // Ya no necesitas validar si el correo electrónico existe
      data.fullnames = data.nombres + ' ' + data.apellidos;

      if (req.files) {
        // Procesar los archivos si existen (sin cambios)
        if (req.files.predios) {
          var predios_path = req.files.predios.path;
          var predios_name = path.basename(predios_path);
          var dest_predios = './uploads/predios/' + predios_name;
          fs.renameSync(predios_path, dest_predios);
          data.predios = predios_name;
        }

        if (req.files.copiaCedula) {
          var copiaCedula_path = req.files.copiaCedula.path;
          var copiaCedula_name = path.basename(copiaCedula_path);
          var dest_copiaCedula = './uploads/copiaCedula/' + copiaCedula_name;
          fs.renameSync(copiaCedula_path, dest_copiaCedula);
          data.copiaCedula = copiaCedula_name;
        }

        if (req.files.escrituras) {
          var escrituras_path = req.files.escrituras.path;
          var escrituras_name = path.basename(escrituras_path);
          var dest_escrituras = './uploads/escrituras/' + escrituras_name;
          fs.renameSync(escrituras_path, dest_escrituras);
          data.escrituras = escrituras_name;
        }

        if (req.files.planos) {
          var planos_path = req.files.planos.path;
          var planos_name = path.basename(planos_path);
          var dest_planos = './uploads/planos/' + planos_name;
          fs.renameSync(planos_path, dest_planos);
          data.planos = planos_name;
        }
      }

      // Crear el cliente
      let cliente = await Cliente.create(data);
      res.status(200).send({ data: cliente });
    } catch (error) {
      console.error(error);
      res.status(500).send({ data: undefined, message: 'Error al registrar el cliente.' });
    }
  } else {
    res.status(403).send({ data: undefined, message: 'NoToken' });
  }
};


const listar_clientes_admin = async function (req, res) {
  try {
    if (req.user) {
      let filtro = req.params['filtro'];
      
      // Show last 10 clients when filter is empty/undefined/'ultimos'
      if (!filtro || filtro === '' || filtro === 'ultimos') {
        let clientes = await Cliente.find()
          .sort({ createdAt: -1 })
          .limit(10);
        return res.status(200).send({ data: clientes });
      }

      // Search functionality when filter has value
      let clientes = await Cliente.find({
        $or: [
          { nombres: new RegExp(filtro, 'i') },
          { apellidos: new RegExp(filtro, 'i') },
          { numeroCedula: new RegExp(filtro, 'i') },
          { email: new RegExp(filtro, 'i') },
          { fullnames: new RegExp(filtro, 'i') },
        ]
      }).sort({ createdAt: -1 });

      res.status(200).send({ data: clientes });
    } else {
      res.status(403).send({ data: undefined, message: 'NoToken' });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send({ data: undefined, message: 'Error en el servidor' });
  }
};

const obtener_datos_cliente_admin = async (req, res) => {
  const id = req.params.id;
  const token = req.headers['authorization'];

  try {
    const cliente = await Cliente.findById(id).populate('asesor');

    if (!cliente) {
      return res.status(404).send({ message: 'Cliente no encontrado' });
    }

    res.status(200).send({ data: cliente });
  } catch (error) {
    res.status(500).send({ message: 'Error en el servidor', error });
  }
};

const editar_cliente_admin = async function (req, res) {
  if (req.user) {
    let id = req.params['id'];
    let data = req.body;

    try {
      if (req.files) {
        // Subir archivo predios
        if (req.files.predios) {
          var predios_path = req.files.predios.path;
          var predios_name = path.basename(predios_path);
          var dest_predios = './uploads/predios/' + predios_name;

          // Mover archivo a la carpeta adecuada
          fs.renameSync(predios_path, dest_predios);

          // Extraer solo el nombre del archivo
          var str_path = predios_name.split('\\').pop();

          // Almacenar solo el nombre del archivo en MongoDB
          data.predios = str_path;
        }

        // Subir archivo copiaCedula
        if (req.files.copiaCedula) {
          var copiaCedula_path = req.files.copiaCedula.path;
          var copiaCedula_name = path.basename(copiaCedula_path);
          var dest_copiaCedula = './uploads/copiaCedula/' + copiaCedula_name;

          // Mover archivo a la carpeta adecuada
          fs.renameSync(copiaCedula_path, dest_copiaCedula);

          // Guardar solo el nombre del archivo en MongoDB
          data.copiaCedula = copiaCedula_name;
        }

        // Subir archivo escrituras
        if (req.files.escrituras) {
          var escrituras_path = req.files.escrituras.path;
          var escrituras_name = path.basename(escrituras_path);
          var dest_escrituras = './uploads/escrituras/' + escrituras_name;

          // Mover archivo a la carpeta adecuada
          fs.renameSync(escrituras_path, dest_escrituras);

          // Guardar solo el nombre del archivo en MongoDB
          data.escrituras = escrituras_name;
        }

        // Subir archivo planos
        if (req.files.planos) {
          var planos_path = req.files.planos.path;
          var planos_name = path.basename(planos_path);
          var dest_planos = './uploads/planos/' + planos_name;

          // Mover archivo a la carpeta adecuada
          fs.renameSync(planos_path, dest_planos);

          // Guardar solo el nombre del archivo en MongoDB
          data.planos = planos_name;
        }
      }

      let cliente = await Cliente.findByIdAndUpdate(id, data, { new: true });
      res.status(200).send({ data: cliente });
    } catch (error) {
      res.status(500).send({ message: 'Error al editar el cliente', error });
    }
  } else {
    res.status(403).send({ data: undefined, message: 'NoToken' });
  }
};

const listar_clientes_modal_admin = async function (req, res) {
  if (req.user) {
    let filtro = req.params['filtro'];
    let clientes = await Cliente.find({
      $or: [
        { nombres: new RegExp(filtro, 'i') },
        { apellidos: new RegExp(filtro, 'i') },
        { n_doc: new RegExp(filtro, 'i') },
        { email: new RegExp(filtro, 'i') },
        { fullnames: new RegExp(filtro, 'i') },
      ]
    }).select('_id fullnames nombres apellidos email estado tipo n_doc codigoCatastral');
    res.status(200).send({ data: clientes });
  } else {
    res.status(403).send({ data: undefined, message: 'NoToken' });
  }
};

const listar_ultimos_clientes = async function (req, res) {
  if (req.user) {
    let clientes = await Cliente.find().sort({ createAt: -1 }).limit(10);
    res.status(200).send({ data: clientes });
  } else {
    res.status(403).send({ data: undefined, message: 'NoToken' });
  }
};

const cambiar_estado_cliente_admin = async function (req, res) {
    if (req.user) {
        let id = req.params['id'];
        let data = req.body;

        let nuevo_seguimiento;
        if (data.seguimiento) {
            nuevo_seguimiento = false;
        } else if (!data.seguimiento) {
            nuevo_seguimiento = true;
        }

        let cliente = await Cliente.findByIdAndUpdate({ _id: id }, {
            seguimiento: nuevo_seguimiento
        });

        res.status(200).send({ data: cliente });
    } else {
        res.status(403).send({ data: undefined, message: 'NoToken' });
    }
}

const generar_token_encuesta_admin = async function (req,res) {
  if (req.user) {
      let cliente = req.params['cliente'];
      let venta = req.params['venta'];

      var payload = {
              venta: venta,
              cliente: cliente,
              iat: moment().unix(),
              exp: moment().add(3,'days').unix(),
        }

      let token = jwt.encode(payload, 'Cmdfgs675sdf8sd6fs7f5sdlkdfghRiAv2323a');
      
      res.status(200).send({token:token});
  }else{
      res.status(403).send({data: undefined, message: 'NoToken'});
  }
}

const enviar_encuesta_admin = async function (req,res) {
  let data = req.body;
      let cliente;
      let venta;
      try {
        cliente = await Cliente.findById({_id:data.cliente});
      } catch (error) {
        res.status(200).send({data:undefined, message: 'Codigo de cliente no existe'});
      }
      
      try {
        venta = await Venta.findById({_id:data.venta});
        data.asesor = venta.asesor;
      } catch (error) {
        res.status(200).send({data:undefined, message: 'Codigo de venta no existe'});
      }

      let encuestas = await Encuesta_satisfaccion.find({cliente:cliente._id, venta:venta._id});

      if (encuestas.length == 0) {
        let encuesta = await Encuesta_satisfaccion.create(data);
        await Venta.findByIdAndUpdate({_id:venta._id},{encuesta:true});
        generar_actividad_venta(venta._id, 'Se completó la encuesta de satisfacción');
        res.status(200).send({data:encuesta});
        
      }else{
        res.status(200).send({data:undefined, message: 'Ya se ha enviado la encuesta'});
      }
      
}

const obtener_encuesta_cliente_admin = async (req, res) => {
  if (req.user) {
    let id = req.params['id'];

    try {
      let encuesta = await Encuesta_satisfaccion.findOne({venta:id});
      res.status(200).send({data:encuesta});
    } catch (error) {
      res.status(200).send({ data:undefined });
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
  registro_cliente_admin,
  listar_clientes_admin,
  obtener_datos_cliente_admin,
  editar_cliente_admin,
  listar_clientes_modal_admin,
  cambiar_estado_cliente_admin,
  generar_token_encuesta_admin,
  enviar_encuesta_admin,
  obtener_encuesta_cliente_admin,
  listar_ultimos_clientes
};
