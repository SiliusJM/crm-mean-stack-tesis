var Servicio = require('../models/Servicio');
var fs = require('fs');
var path = require('path');

const registro_serviciobase_admin = async function (req, res) {
    if (req.user) {
        let data = req.body;

        try {
            let servicios = await Servicio.find({ titulo: data.titulo });

            if (servicios.length >= 1) {
                res.status(200).send({ data: undefined, message: 'Ya existe un servicio con este titulo' });
            } else {
                var img_path = req.files.banner.path;
                var str_path = img_path.split(path.sep); // Usar path.sep para manejar las diferencias entre sistemas operativos
                var name = str_path[str_path.length - 1]; // Obtener el nombre del archivo

                data.slug = data.titulo.trim().toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
                data.banner = name;
                let reg = await Servicio.create(data);
                res.status(200).send({ data: reg });
            }
        } catch (error) {
            console.log(error);
            res.status(500).send({data:undefined,message: 'Error detallado: ' + error.message});
            /* res.status(200).send({ data: undefined, message: 'Ocurrió un problema al registrar el servicio' }); */
        }

    } else {
        res.status(403).send({ data: undefined, message: 'NoToken' });
    }
}

const listar_servicios_admin = async function (req,res) {
    if (req.user) {
        let servicios = await Servicio.find().sort({titulo:1});
        res.status(200).send({data:servicios});
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const get_image_servicio = async function (req, res) {
    var img = req.params['img'];

    fs.stat(path.join(__dirname, '../uploads/servicios', img), function (err) {
        if (!err) {
            let path_img = path.join(__dirname, '../uploads/servicios', img);
            res.status(200).sendFile(path.resolve(path_img));
        } else {
            let path_img = path.join(__dirname, '../uploads', 'default.jpg');
            res.status(200).sendFile(path.resolve(path_img));
        }
    });
}

const obtener_datos_servicio_admin = async function (req,res) {
    if (req.user) {
        let id = req.params['id'];
        
        try {
            let servicio = await Servicio.findById({_id:id});
            res.status(200).send({data:servicio});
        } catch (error) {
            res.status(200).send({data:undefined});
        }
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const actualizar_serviciobase_admin = async function (req,res) {
    if (req.user) {
        let id = req.params['id'];
        let data = req.body;

        try {
            let servicios = await Servicio.find({titulo:data.titulo});

            if (servicios.length >=1) {
                if (servicios[0]._id == id) {
                    if (req.files) {
                        //Si hay imagen
                        var img_path = req.files.banner.path;
                        var str_path = img_path.split(path.sep);
                        var name = str_path[str_path.length - 1];
                        
                        data.slug = data.titulo.trim().toLowerCase().replace(/ /g,'-').replace(/[^\w-]+/g,'');
                        data.banner = name;

                        // Eliminar la imagen anterior
                        let servicio = await Servicio.findById({ _id: id });
                        if (servicio.banner) {
                            fs.unlink(path.join(__dirname, '../uploads/servicios', servicio.banner), (err) => {
                                if (err) throw err;
                            });
                        }

                        let reg = await Servicio.findByIdAndUpdate({_id:id},{
                            titulo: data.titulo,
                            slug: data.slug,
                            descripcion: data.descripcion,
                            precio: data.precio,
                            banner: data.banner
                        });
                        res.status(200).send({data:reg});
                    }else{
                        data.slug = data.titulo.trim().toLowerCase().replace(/ /g,'-').replace(/[^\w-]+/g,'');
                        let reg = await Servicio.findByIdAndUpdate({_id:id},{
                            titulo: data.titulo,
                            slug: data.slug,
                            descripcion: data.descripcion,
                            precio: data.precio
                        });
                        res.status(200).send({data:reg});
                    }

                }else{
                    res.status(200).send({data:undefined,message:'Ya existe un servicio con este titulo'});
                }
                
            }else{
                
                if (req.files) {
                    //Si hay imagen
                    var img_path = req.files.banner.path;
                    var str_path = img_path.split(path.sep);
                    var name = str_path[str_path.length - 1];
                    
                    data.slug = data.titulo.trim().toLowerCase().replace(/ /g,'-').replace(/[^\w-]+/g,'');
                    data.banner = name;

                    // Eliminar la imagen anterior
                    let servicio = await Servicio.findById({ _id: id });
                    if (servicio.banner) {
                        fs.unlink(path.join(__dirname, '../uploads/servicios', servicio.banner), (err) => {
                            if (err) throw err;
                        });
                    }

                    let reg = await Servicio.findByIdAndUpdate({_id:id},{
                        titulo: data.titulo,
                        slug: data.slug,
                        descripcion: data.descripcion,
                        precio: data.precio,
                        banner: data.banner
                    });
                    res.status(200).send({data:reg});
                }else{
                    data.slug = data.titulo.trim().toLowerCase().replace(/ /g,'-').replace(/[^\w-]+/g,'');
                    let reg = await Servicio.findByIdAndUpdate({_id:id},{
                        titulo: data.titulo,
                        slug: data.slug,
                        descripcion: data.descripcion,
                        precio: data.precio
                    });
                    res.status(200).send({data:reg});
                }

                
            }
        } catch (error) {
            console.log(error);
            res.status(500).send({data:undefined,message: 'Error detallado: ' + error.message});
            /* res.status(200).send({data:undefined,message:'Ocurrió un problema al registrar el servicio'}); */
        }

    }else{
        res.status(403).send({data:undefined,message:'NoToken'});
    }
}

const cambiar_estado_servicio_admin = async function (req,res) {
    if (req.user) {
        let id = req.params['id'];
        let data = req.body;

        let nuevo_estado;
        if(data.estado) {
            nuevo_estado = false
        }else if(!data.estado){
            nuevo_estado = true
        }

        let servicio = await Servicio.findByIdAndUpdate({_id:id},{
            estado: nuevo_estado
        });

        res.status(200).send({data:servicio});
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const eliminar_servicio_admin = async function (req, res) {
    if (req.user) { // Verifica que el usuario esté autenticado
        let id = req.params['id']; // Obtén el ID del servicio a eliminar

        try {
            // Busca y elimina el servicio
            let servicio = await Servicio.findByIdAndDelete({_id: id});
            if (servicio) {
                // Si hay un banner asociado al servicio, intenta eliminar el archivo
                if (servicio.banner) {
                    let path_img = './uploads/servicios/' + servicio.banner;
                    if (fs.existsSync(path_img)) {
                        fs.unlinkSync(path_img); // Elimina el archivo de imagen
                    }
                }
                return res.status(200).send({data: servicio}); // Respuesta exitosa
            } else {
                return res.status(404).send({message: 'El servicio no existe'});
            }
        } catch (error) {
            console.error(error); // Muestra el error en los logs del servidor
            return res.status(500).send({message: 'Error al eliminar el servicio'});
        }
    } else {
        return res.status(403).send({message: 'NoToken'});
    }
};



module.exports = {
    registro_serviciobase_admin,
    listar_servicios_admin,
    get_image_servicio,
    obtener_datos_servicio_admin,
    actualizar_serviciobase_admin,
    cambiar_estado_servicio_admin,
    eliminar_servicio_admin
}