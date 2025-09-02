const mongoose = require('mongoose');

const scheduledJobSchema = new mongoose.Schema({
    jobId: String, // ID de la tarea
    scheduledAt: Date,
});

module.exports = mongoose.model('ScheduledJob', scheduledJobSchema);