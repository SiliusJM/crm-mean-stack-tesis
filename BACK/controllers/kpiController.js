var Pago = require('../models/Pago');
var Venta = require('../models/Venta');
var Servicio = require('../models/Servicio');
var Venta_detalle = require('../models/Venta_detalle');
var Cliente = require('../models/Cliente');
const Asesor = require('../models/Colaborador');

const obtener_kpi_mensuales = async (req, res) => {
    if (req.user) {

        let today = new Date();
        let year = today.getFullYear();

        let first = year + "-01-01";
        let last = year + "-12-31";

        var meses = [0,0,0,0,0,0,0,0,0,0,0,0];

        var pagos = await Pago.find({createdAt:{
            $gte: new Date(first+'T00:00:00'),
            $lt: new Date(last+'T23:59:59')
        }});
        c
        for (var item of pagos){
            let element_date = new Date(item.createdAt);
            let month_element = element_date.getMonth()+1;

            if (month_element == 1){
                meses[0] += item.monto;
            }else if (month_element == 2){
                meses[1] += item.monto;
            }else if (month_element == 3){
                meses[2] += item.monto;
            }else if (month_element == 4){
                meses[3] += item.monto;
            }else if (month_element == 5){
                meses[4] += item.monto;
            }else if (month_element == 6){
                meses[5] += item.monto;
            }else if (month_element == 7){
                meses[6] += item.monto;
            }else if (month_element == 8){
                meses[7] += item.monto;
            }else if (month_element == 9){
                meses[8] += item.monto;
            }else if (month_element == 10){
                meses[9] += item.monto;
            }else if (month_element == 11){
                meses[10] += item.monto;
            }else if (month_element == 12){
                meses[11] += item.monto;
            } 
        }
        res.status(200).send({data: meses});
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const kpi_prospectos_mensuales = async (req, res) => {
    if (req.user) {
        const today = new Date();
        const year = today.getFullYear();

        // Formato de las fechas debe coincidir con "YYYY-MM-DD HH:mm:ss"
        const first = `${year}-01-01 00:00:00`;
        const last = `${year}-12-31 23:59:59`;

        const meses = new Array(12).fill(0); // Inicializa array con 12 ceros

        // Consulta usando fecha_creacion como string
        const clientes = await Cliente.find({
            fecha_creacion: {
                $gte: first,
                $lte: last
            }
        });

        // Procesar cada cliente
        for (const item of clientes) {
            const fechaStr = item.fecha_creacion; // Ejemplo: "2025-01-22 09:34:09"
            const [datePart] = fechaStr.split(' '); // Separa la fecha del tiempo
            const [yearStr, monthStr] = datePart.split('-'); // Obtiene mes como string
            
            const mes = parseInt(monthStr, 10); // Convierte a número (1-12)
            
            if (mes >= 1 && mes <= 12) {
                meses[mes - 1] += 1; // Ajusta a índice 0-based
            }
        }

        res.status(200).send({ data: meses });
    } else {
        res.status(403).send({ data: undefined, message: 'NoToken' });
    }
};

const kpi_ventas_mensuales = async (req, res) => {
    if (req.user) {

        let today = new Date();
        let year = today.getFullYear();

        let first = year + "-01-01";
        let last = year + "-12-31";

        var meses = [0,0,0,0,0,0,0,0,0,0,0,0];

        var ventas = await Venta.find({createdAt:{
            $gte: new Date(first+'T00:00:00'),
            $lt: new Date(last+'T23:59:59')
        }});
        

        for (var item of ventas){
            let element_date = new Date(item.createdAt);
            let month_element = element_date.getMonth()+1;

            if (month_element == 1){
                meses[0] += 1;
            }else if (month_element == 2){
                meses[1] += 1;
            }else if (month_element == 3){
                meses[2] += 1;
            }else if (month_element == 4){
                meses[3] += 1;
            }else if (month_element == 5){
                meses[4] += 1;
            }else if (month_element == 6){
                meses[5] += 1;
            }else if (month_element == 7){
                meses[6] += 1;
            }else if (month_element == 8){
                meses[7] += 1;
            }else if (month_element == 9){
                meses[8] += 1;
            }else if (month_element == 10){
                meses[9] += 1;
            }else if (month_element == 11){
                meses[10] += 1;
            }else if (month_element == 12){
                meses[11] += 1;
            } 
        }
        res.status(200).send({data: meses});
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const kpi_ventas_mensuales2 = async (req, res) => {
    if (req.user) {

        let month = req.params['month'];
        let year = req.params['year'];

        let first = year + '-' + month + '-01';
        let last = new Date(year + '-' + month + '-01T00:00:00');
        last.setDate(last.getDate() + 30);

        var meses = [0,0,0,0,0,0,0,0,0,0,0,0];

        var ventas = await Venta.find({createdAt:{
            $gte: new Date(first+'T00:00:00'),
            $lt: new Date(last)
        }});
        

        for (var item of ventas){
            let element_date = new Date(item.createdAt);
            let month_element = element_date.getMonth()+1;

            if (month_element == 1){
                meses[0] += 1;
            }else if (month_element == 2){
                meses[1] += 1;
            }else if (month_element == 3){
                meses[2] += 1;
            }else if (month_element == 4){
                meses[3] += 1;
            }else if (month_element == 5){
                meses[4] += 1;
            }else if (month_element == 6){
                meses[5] += 1;
            }else if (month_element == 7){
                meses[6] += 1;
            }else if (month_element == 8){
                meses[7] += 1;
            }else if (month_element == 9){
                meses[8] += 1;
            }else if (month_element == 10){
                meses[9] += 1;
            }else if (month_element == 11){
                meses[10] += 1;
            }else if (month_element == 12){
                meses[11] += 1;
            } 
        }
        res.status(200).send({data: meses});
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const kpi_prospectos_genero = async (req, res) => {
    if (req.user) {

        let today = new Date();
        let year = today.getFullYear();

        let first = year + "-01-01";
        let last = year + "-12-31";

        var generos = [0,0,0];

        var clientes = await Cliente.find({createdAt:{
            $gte: new Date(first+'T00:00:00'),
            $lt: new Date(last+'T23:59:59')
        }});
        
        for (var item of clientes){
            if (item.genero == 'Masculino'){
                generos[0] += 1;
                
            }else if (item.genero == 'Femenino'){
                generos[1] += 1;
                
            }else{
                generos[2] += 1;
            }
        }
        
        res.status(200).send({data: generos});
    }else{
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const kpi_servicios = async (req, res) => {
    if (req.user) {

        let today = new Date();
        let year = today.getFullYear();

        let first = year + "-01-01";
        let last = year + "-12-31";

        // Obtener todos los servicios disponibles
        var servicios = await Servicio.find({});
        var serviciosCount = {};

        // Crear un mapa de servicios por ID
        var serviciosMap = {};
        servicios.forEach(servicio => {
            serviciosMap[servicio._id.toString()] = servicio.titulo;
            serviciosCount[servicio.titulo] = 0;
        });

        // Obtener todos los detalles de ventas en el rango de fechas
        var ventasDetalles = await Venta_detalle.find({createdAt:{
            $gte: new Date(first+'T00:00:00'),
            $lt: new Date(last+'T23:59:59')
        }});

        // Contar los servicios vendidos dinámicamente
        for (var item of ventasDetalles){
            let servicioNombre = serviciosMap[item.servicio.toString()];
            if (serviciosCount[servicioNombre] !== undefined) {
                serviciosCount[servicioNombre] += 1;
            }
        }
        
        res.status(200).send({data: serviciosCount});
    } else {
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}

const kpi_asesores = async (req, res) => {
    if (req.user) {

        let today = new Date();
        let year = today.getFullYear();

        let first = year + "-01-01";
        let last = year + "-12-31";

        // Obtener todos los asesores disponibles
        var asesores = await Asesor.find({});
        var asesoresCount = {};

        // Crear un mapa de asesores por ID
        var asesoresMap = {};
        asesores.forEach(asesor => {
            asesoresMap[asesor._id.toString()] = asesor.fullnames;
            asesoresCount[asesor.fullnames] = 0;
        });

        // Obtener todas las ventas en el rango de fechas
        var ventas = await Venta.find({createdAt:{
            $gte: new Date(first+'T00:00:00'),
            $lt: new Date(last+'T23:59:59')
        }});

        // Contar las ventas por asesor dinámicamente
        for (var item of ventas){
            let asesorNombre = asesoresMap[item.asesor.toString()];
            if (asesoresCount[asesorNombre] !== undefined) {
                asesoresCount[asesorNombre] += 1;
            }
        }
        
        res.status(200).send({data: asesoresCount});
    } else {
        res.status(403).send({data: undefined, message: 'NoToken'});
    }
}


module.exports = {
    obtener_kpi_mensuales,
    kpi_prospectos_mensuales,
    kpi_ventas_mensuales,
    kpi_prospectos_genero,
    kpi_servicios,
    kpi_asesores
}