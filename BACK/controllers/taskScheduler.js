const schedule = require('node-schedule');
const Cliente_tarea = require('../models/Cliente_tarea');
const Subscription = require('../models/Subscription');
const webPush = require('../push');

const scheduledJobs = {};

async function scheduleTaskNotifications() {
    try {
        console.log('[Scheduler] Checking for pending tasks...');
        
        const tareas = await Cliente_tarea.find({ 
            estado: false, 
            notificado: false 
        }).lean();

        for (const tarea of tareas) {
            const tareaId = tarea._id.toString();
            const tareaFechaHora = new Date(`${tarea.fecha}T${tarea.hora}:00-05:00`);
            const now = new Date();

            // Eliminar jobs obsoletos
            if (scheduledJobs[tareaId] && scheduledJobs[tareaId].nextInvocation() < now) {
                scheduledJobs[tareaId].cancel();
                delete scheduledJobs[tareaId];
            }

            // Programar nueva notificación
            if (!scheduledJobs[tareaId] && tareaFechaHora > now) {
                scheduledJobs[tareaId] = schedule.scheduleJob(tareaFechaHora, async () => {
                    try {
                        const subscriptions = await Subscription.find({ userId: tarea.asesor });
                        
                        // Enviar notificaciones
                        await Promise.all(subscriptions.map(async (sub) => {
                            try {
                                const payload = JSON.stringify({
                                    title: tarea.tarea,
                                    body: `A las ${tarea.hora} del ${tarea.fecha}`,
                                    icon: '/assets/media/logos/logo_ria_2.png'
                                });
                                
                                await webPush.sendNotification(sub.subscription, payload);
                                console.log(`[${tareaId}] Notificación enviada a ${sub.subscription.endpoint.slice(0, 25)}...`);
                                
                            } catch (error) {
                                if (error.statusCode === 410) { // Eliminar suscripción expirada
                                    await Subscription.findByIdAndDelete(sub._id);
                                }
                                console.error(`[${tareaId}] Error: ${error.message}`);
                            }
                        }));

                        // Marcar como notificada
                        await Cliente_tarea.findByIdAndUpdate(tareaId, { notificado: true });
                        console.log(`[${tareaId}] Tarea completada ✅`);

                    } catch (error) {
                        console.error(`[${tareaId}] Error crítico: ${error.message}`);
                    } finally {
                        delete scheduledJobs[tareaId];
                    }
                });
            }
        }

    } catch (error) {
        console.error('[Scheduler] Error general:', error);
    }
}

// Sincronizar cada 1 minuto
function startPeriodicSync() {
    setInterval(() => {
        console.log('\n--- Nueva sincronización ---');
        scheduleTaskNotifications();
    }, 60 * 1000);
    
    // Ejecución inicial
    scheduleTaskNotifications();
}

module.exports = { startPeriodicSync };