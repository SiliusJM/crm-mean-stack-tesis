
var Colaborador = require('../models/Colaborador');
var bcrypt = require('bcrypt-nodejs');
var jwt = require('../helpers/jwt');
const { log } = require('handlebars');
require('dotenv').config();

const registro_colaborador_admin = async function (req, res) {
    if (req.user) {
        let data = req.body;
        try {

            var colaboradores = await Colaborador.find({email: data.email});

            bcrypt.hash(process.env.PASSWORD_DEFECTO, null, null, async function (err, hash) {
                if (err) {
                    res.status(200).send({data: undefined, message: 'No se pudo generar la contraseña'});
                }else{
                    if (colaboradores.length >=1) {
                        res.status(200).send({data: undefined, message: 'El correo electronico ya existe'});
                    }else{
                        data.fullnames = data.nombres + ' ' + data.apellidos;
                        data.password = hash;
                        let colaborador = await Colaborador.create(data);
                        res.status(200).send({data: colaborador});
                    }
                }
            });
            
        } catch (error) {
            res.status(200).send({data: undefined, message: 'Verifique los campos del formulario'});
        }
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const cambiar_pass = async function (req, res) {
    let data = req.body;
    
    var colaboradores = await Colaborador.find({email: data.email});

    if(colaboradores.length >=1){
        // Si existe la cuenta
        if (colaboradores[0].estado) {
            bcrypt.compare(data.password, colaboradores[0].password, async function (err, check) {
                if (check) {
                    res.status(200).send({
                        data: colaboradores[0],
                        message: 'Contraseña Cambiada'
                    });

                    bcrypt.hash(data.new_password, null, null, async function (err, hash) {
                        if (err) {
                            
                            res.status(406).send({data: undefined, message: 'No se pudo generar la contraseña'});
                        }else{
                            /* data.password = hash; */
                            let colaborador = await Colaborador.updateOne(
                                { _id: colaboradores[0]._id },
                                { $set: { password: hash } }
                            );
                            
                        }
                    });
                    
                }else{
                    
                    res.status(200).send({data: undefined, message: 'Tu contraseña actual es incorrecta.'});
                }
            });
        }else{
            
            res.status(406).send({data: undefined, message: 'No tienes acceso al sistema.'});
        }

    }else{
        
        res.status(406).send({data: undefined, message: 'Cuenta no encontrada.'});
    }
}

const login_admin = async function (req, res) {
    
    let data = req.body;
    
    var colaboradores = await Colaborador.find({email: data.email});

    if(colaboradores.length >=1){
        // Si existe la cuenta
        if (colaboradores[0].estado) {
            bcrypt.compare(data.password, colaboradores[0].password, async function (err, check) {
                if (check) {
                    res.status(200).send({
                        data: colaboradores[0],
                        token: jwt.createToken(colaboradores[0])
                    });
                }else{
                    res.status(200).send({data: undefined, message: 'Contraseña Incorrecta.'});
                }
            });
        }else{
            res.status(200).send({data: undefined, message: 'No tienes acceso al sistema.'});
        }

    }else{
        res.status(200).send({data: undefined, message: 'El correo electrónico no existe.'});
    }
}

const listar_colaboradores_admin = async function (req,res) {
    if (req.user) {
        let colaboradores = await Colaborador.find();
        res.status(200).send({data:colaboradores});
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const listar_asesores_admin = async function (req,res) {
    if (req.user) {
        let colaboradores = await Colaborador.find({
            rol: { $in: ['Asesor', 'Administrador'] },
            estado: true
        }).select('_id fullnames nombres apellidos rol');
        res.status(200).send({data:colaboradores});
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const listar_arquitectos_admin = async function (req,res) {
    if (req.user) {
        let colaboradores = await Colaborador.find({
            rol: { $in: ['Arquitecto'] },
            estado: true
        }).select('_id fullnames nombres apellidos rol');
        res.status(200).send({data:colaboradores});
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const cambiar_estado_colaborador_admin = async function (req,res) {
    if (req.user) {
        let id = req.params['id'];
        let data = req.body;

        let nuevo_estado;
        if(data.estado) {
            nuevo_estado = false
        }else if(!data.estado){
            nuevo_estado = true
        }

        let colaborador = await Colaborador.findByIdAndUpdate({_id:id},{
            estado: nuevo_estado
        });

        res.status(200).send({data:colaborador});
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const obtener_datos_colaborador_admin = async function (req,res) {
    if (req.user) {
        let id = req.params['id'];
        
        try {
            let colaborador = await Colaborador.findById({_id:id});
            res.status(200).send({data:colaborador});
        } catch (error) {
            res.status(200).send({data:undefined});
        }
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const editar_colaborador_admin = async function (req, res) {
    if (req.user) {
        let id = req.params['id'];
        let data = req.body;

        let colaborador = await Colaborador.findByIdAndUpdate({_id:id},{
            nombres: data.nombres,
            apellidos: data.apellidos,
            fullnames: data.nombres + ' ' + data.apellidos,
            genero: data.genero,
            email: data.email,
            telefono: data.telefono,
            n_doc: data.n_doc,
            pais: data.pais,
            rol: data.rol,
        });

        res.status(200).send({data:colaborador});
        
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const eliminar_colaborador_admin = async function (req, res) {
    if (req.user) {
        let id = req.params['id'];
        
        try {
            let colaborador = await Colaborador.findByIdAndDelete({_id:id});
            res.status(200).send({data:colaborador});
        } catch (error) {
            res.status(200).send({data:undefined});
        }
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const cambiar_contrasena_colaborador = async function (req, res) {
    if (req.user) {
        let id = req.params['id'];
        let data = req.body;

        try {
            // Obtener el colaborador por su ID
            let colaborador = await Colaborador.findById(id);
            if (!colaborador) {
                return res.status(404).send({data: undefined, message: 'Colaborador no encontrado'});
            }

            // Verificar la contraseña actual
            let isMatch = await bcrypt.compare(data.currentPassword, colaborador.password);
            if (!isMatch) {
                return res.status(400).send({data: undefined, message: 'Contraseña actual incorrecta'});
            }

            // Encriptar la nueva contraseña
            let hashedPassword = await bcrypt.hash(data.newPassword, 10);

            // Actualizar la contraseña del colaborador
            colaborador.password = hashedPassword;
            await colaborador.save();

            res.status(200).send({data: colaborador});
        } catch (error) {
            res.status(500).send({data: undefined, message: 'Error al cambiar la contraseña'});
        }
    } else {
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

module.exports = {
    registro_colaborador_admin,
    login_admin,
    listar_colaboradores_admin,
    cambiar_estado_colaborador_admin,
    obtener_datos_colaborador_admin,
    editar_colaborador_admin,
    listar_asesores_admin,
    listar_arquitectos_admin,
    eliminar_colaborador_admin,
    cambiar_contrasena_colaborador,
    cambiar_pass
}