const mongoose = require('mongoose');
const practiceSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 140 },
  platform: { type: String, trim: true, default: 'Other', maxlength: 60 },
  topic: { type: String, trim: true, default: 'General', maxlength: 60 },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Easy' },
  status: { type: String, enum: ['Solved', 'Attempted', 'Pending'], default: 'Pending' },
  url: { type: String, trim: true, default: '' },
  notes: { type: String, trim: true, maxlength: 1000, default: '' },
  practicedAt: { type: Date, default: Date.now },
}, { timestamps: true });
module.exports = mongoose.model('Practice', practiceSchema);
