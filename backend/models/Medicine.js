const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  dosage: { type: String },
  schedule: [{ // array of times each day as "HH:MM" strings or custom
    time: String
  }],
  startDate: Date,
  endDate: Date,
  notes: String,
  sharedWithFamily: { type: Boolean, default: true } // whether family can see
}, { timestamps: true });

module.exports = mongoose.model('Medicine', medicineSchema);
