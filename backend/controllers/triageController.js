import SupportRequest from '../models/SupportRequest.js';
import { generateTriageAssessment } from '../services/geminiService.js';

export const createTriageRequest = async (req, res) => {
  try {
    const { name, age, phone, email, supportType, description } = req.body;

    const aiAssessment = await generateTriageAssessment(supportType, description, name);

    const newRequest = new SupportRequest({
      name,
      age,
      phone,
      email,
      supportType,
      description,
      aiAssessment
    });

    await newRequest.save();

    res.status(201).json({ message: 'Support request created and triaged successfully', request: newRequest });
  } catch (error) {
    res.status(500).json({ message: 'Error processing triage request', error: error.message });
  }
};
