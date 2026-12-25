const mongoose = require('mongoose');
const attemptSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  questionId: { type: String, required: true },
  category: { type: String, required: true },
  selectedIndex: { type: Number, required: true },
  correct: { type: Boolean, required: true },
}, { timestamps: true });
module.exports = mongoose.model('Attempt', attemptSchema);
