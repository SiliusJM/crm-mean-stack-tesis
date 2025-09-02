const express = require('express');
const router = express.Router();
const Subscription = require('../models/Subscription');

// Verificar existencia de suscripción
router.post('/check-subscription', async (req, res) => {
    try {
        const { userId, endpoint } = req.body;
        const exists = await Subscription.exists({ 
            userId, 
            'subscription.endpoint': endpoint 
        });
        res.status(200).json({ exists });
    } catch (error) {
        console.error('[Subscription] Check error:', error);
        res.status(500).json({ error: 'Error checking subscription' });
    }
});

// Guardar nueva suscripción
router.post('/subscribe', async (req, res) => {
    console.log('[POST /subscribe] Body recibido:', req.body); // Log del body
  
    try {
      const { userId, subscription } = req.body;
  
      if (!userId || !subscription?.endpoint) {
        console.error('Campos faltantes');
        return res.status(400).json({ error: 'userId o subscription faltantes' });
      }
  
      // Verificar duplicados
      const existingSub = await Subscription.findOne({
        userId,
        'subscription.endpoint': subscription.endpoint
      });
  
      if (existingSub) {
        console.log('Suscripción ya existe:', existingSub._id);
        return res.status(200).json({ message: 'Suscripción existente' });
      }
  
      // Guardar nueva suscripción
      const newSub = new Subscription({ userId, subscription });
      await newSub.save();
      console.log('Nueva suscripción guardada:', newSub._id);
  
      res.status(201).json({ id: newSub._id });
  
    } catch (error) {
      console.error('Error crítico en /subscribe:', error);
      res.status(500).json({ 
        error: 'Error interno',
        details: error.message 
      });
    }
  });

module.exports = router;