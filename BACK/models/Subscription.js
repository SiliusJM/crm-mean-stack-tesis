const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Colaborador'
    },
    subscription: {
        type: {
            endpoint: String,
            keys: {
                p256dh: String,
                auth: String
            }
        },
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Índice único para evitar duplicados
subscriptionSchema.index({ 
    userId: 1, 
    'subscription.endpoint': 1 
}, { unique: true });

module.exports = mongoose.model('Subscription', subscriptionSchema);