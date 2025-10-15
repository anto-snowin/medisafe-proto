const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['patient','doctor','family'], required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // for patients: who is their doctor
  familyOf: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // for family: which patient they belong to
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
