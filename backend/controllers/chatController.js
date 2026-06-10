import { generateChatResponse } from '../services/geminiService.js';

export const handleChat = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }

    const responseText = await generateChatResponse(message);
    res.status(200).json({ response: responseText });
  } catch (error) {
    res.status(500).json({ message: 'Error processing chat request', error: error.message });
  }
};
