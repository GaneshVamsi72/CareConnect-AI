import mongoose from 'mongoose';

const volunteerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  skills: { type: String, required: true },
  availability: { type: String, required: true },
  motivation: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model('Volunteer', volunteerSchema);
