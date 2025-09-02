const socketIo = require('socket.io');
let io;

module.exports = {
    init: function(server) {
        io = socketIo(server, {
            cors: {
                origin: "http://localhost:4200",
                methods: ["GET", "POST"],
                allowedHeaders: ["Authorization"],
                credentials: true
            }
        });
        return io;
    },
    getIo: function() {
        if (!io) {
            throw new Error("Socket.io no está inicializado");
        }
        return io;
    }
};