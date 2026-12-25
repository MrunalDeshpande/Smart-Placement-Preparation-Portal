const mongoose = require('mongoose');
const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  company: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  stage: { type: String, enum: ['Applied', 'Online Assessment', 'Technical Interview', 'HR Interview', 'Offer'], default: 'Applied' },
  status: { type: String, enum: ['In Progress', 'Selected', 'Rejected', 'Withdrawn'], default: 'In Progress' },
  appliedOn: { type: Date, default: Date.now },
  notes: { type: String, trim: true, maxlength: 1000, default: '' },
}, { timestamps: true });
module.exports = mongoose.model('Application', applicationSchema);
