const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  medicineId: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine', required: true },
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  takenAt: { type: Date, required: true },
  status: { type: String, enum: ['taken','missed'], required: true },
  note: String
}, { timestamps: true });

module.exports = mongoose.model('Progress', progressSchema);
