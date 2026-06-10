import mongoose from 'mongoose';

const supportRequestSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  supportType: { type: String, required: true },
  description: { type: String, required: true },
  aiAssessment: {
    category: String,
    priority: String,
    caseSummary: String,
    recommendedTeam: String,
    suggestedNextAction: String,
    assessmentTime: { type: Date, default: Date.now }
  }
}, { timestamps: true });

export default mongoose.model('SupportRequest', supportRequestSchema);
