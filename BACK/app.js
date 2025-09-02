var express = require('express');
var bodyparser = require('body-parser');
var mongoose = require('mongoose');
var bcrypt = require('bcrypt-nodejs');
var Colaborador = require('./models/Colaborador');
var Cliente = require('./models/Cliente'); // Importa el modelo Cliente
var port = process.env.port || 4201;
var socket = require('./socket');
const fileUpload = require('express-fileupload');
const cors = require('cors');
const path = require('path');
require('dotenv').config();



var app=express();
var server = require('http').createServer(app); // Crear servidor HTTP
const io = socket.init(server); // Inicializar socket.io con el servidor HTTP

var test_routes = require('./routes/test');
var colaborador_routes = require('./routes/colaborador');
var cliente_routes = require('./routes/cliente');
var prospeccion_routes = require('./routes/prospeccion');
var venta_routes = require('./routes/venta');
var email_routes = require('./routes/email');
var pago_routes = require('./routes/pago');
var kpi_routes = require('./routes/kpi');
var tareasRoutes = require('./routes/tareas');
var subscriptionRoutes = require('./routes/subscription');
const { startPeriodicSync } = require('./controllers/taskScheduler');

var servicio_routes = require('./routes/servicio');

async function createAdminUser() {
    const adminEmail = 'admin';
    const adminPassword = 'admin';

    const existingAdmin = await Colaborador.findOne({ email: adminEmail });
    if (!existingAdmin) {
        const hashedPassword = bcrypt.hashSync(adminPassword, bcrypt.genSaltSync(10));
        const adminUser = new Colaborador({
            nombres: 'Admin',
            apellidos: 'Admin',
            fullnames: 'Admin Admin',
            email: adminEmail,
            password: hashedPassword,
            genero: 'Otro',
            rol: 'Administrador',
            estado: true
        });
        await adminUser.save();
        console.log('Admin user created with email:', adminEmail);
    } else {
        console.log('Admin user already exists.');
    }
}

async function createDefaultCliente() {
    const clienteEmail = 'cliente@demo.com';

    const existingCliente = await Cliente.findOne({ email: clienteEmail });
    if (!existingCliente) {
        const cliente = new Cliente({
            nombres: 'Cliente',
            apellidos: 'Demo',
            fullnames: 'Cliente Demo', // <-- requerido
            email: clienteEmail,
            telefono: '1234567890',
            n_doc: '00000000',
            canal: 'Directo',          // <-- requerido (puedes poner el valor que uses normalmente)
            typeService: 'Demo',       // <-- requerido (puedes poner el valor que uses normalmente)
            seguimiento: true,
            estado: true
        });
        await cliente.save();
        console.log('Default cliente created with email:', clienteEmail);
    } else {
        console.log('Default cliente already exists.');
    }
}

async function connectDB() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/RIA_SYS', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("Conexión a la base de datos exitosa...");

        // Crear usuario administrador y cliente por defecto si no existen
        await createAdminUser();
        await createDefaultCliente();

        // Iniciar servidor solo si la conexión es exitosa
        server.listen(port, function () {
            console.log("Servidor corriendo en el puerto: " + port);

            // Iniciar el scheduler automáticamente
            startPeriodicSync(); // Sincronización periódica
        });
    } catch (error) {
        console.error("Error conectando a la base de datos:", error);
        process.exit(1); // Salir en caso de error
    }
}

io.on('connection', (socket) => {
    console.log('New client connected');

    socket.on('disconnect', () => {
        console.log('Client disconnected');
    });
});

connectDB();

app.use(bodyparser.urlencoded({limit: '50mb', extended: true}));
app.use(bodyparser.json({limit: '50mb', extended: true}));

app.use((req,res,next)=>{
    res.header('Access-Control-Allow-Origin','*'); 
    res.header('Access-Control-Allow-Headers','Authorization, X-API-KEY, Origin, X-Requested-With, Content-Type, Access-Control-Allow-Request-Method');
    res.header('Access-Control-Allow-Methods','GET, PUT, POST, DELETE, OPTIONS');
    res.header('Allow','GET, PUT, POST, DELETE, OPTIONS');
    next();
});

app.use(cors());

app.use(fileUpload({
    createParentPath: true,
    limits: { 
      fileSize: 50 * 1024 * 1024 // 50MB max file size
    },
  }));

app.use('/api', test_routes);
app.use('/api', colaborador_routes);
app.use('/api', cliente_routes);
app.use('/api', servicio_routes);
app.use('/api', prospeccion_routes);
app.use('/api', venta_routes);
app.use('/api', email_routes);
app.use('/api', pago_routes);
app.use('/api', kpi_routes);
app.use('/api', tareasRoutes);
app.use('/api', subscriptionRoutes);

const archivoRoutes = require('./routes/archivoRoutes');
app.use('/api', archivoRoutes);

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

module.exports = app;

