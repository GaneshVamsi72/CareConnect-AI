import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const isHealthcareRelated = (message) => {
  const unrelatedKeywords = [
    'code', 'programming', 'java', 'python', 'cricket', 'ipl', 
    'movie', 'netflix', 'politics', 'election', 'football',
    'math', 'sports', 'entertainment'
  ];
  
  const lowerMsg = message.toLowerCase();
  for (const keyword of unrelatedKeywords) {
    if (new RegExp(`\\b${keyword}\\b`, 'i').test(lowerMsg)) {
      return false;
    }
  }
  return true;
};

export const generateChatResponse = async (message) => {
  try {
    if (!isHealthcareRelated(message)) {
      return "I am CareConnect AI, a healthcare NGO support assistant. I can assist with healthcare support, volunteering, caregiver guidance, mental health resources, and NGO services. Please ask a question related to these areas.";
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const prompt = `You are CareConnect AI, a healthcare NGO support assistant.

Your role is strictly limited to:
* Patient support guidance
* Caregiver support
* Volunteer information
* NGO service information
* Mental health support resources
* Financial assistance guidance
* Healthcare awareness information

You must NOT answer questions outside these domains.

If a question is unrelated to healthcare support or NGO services, politely refuse and redirect the user back to healthcare-related topics.

You are not a general-purpose AI assistant.
You are not a doctor.
You do not provide diagnoses.
You do not prescribe treatments.
You do not answer programming, entertainment, sports, politics, or unrelated questions.

Keep responses supportive, professional, concise, and healthcare-focused.

User message: "${message}"`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error in generateChatResponse:', error);
    throw new Error('Failed to generate chat response from Gemini');
  }
};

export const generateTriageAssessment = async (supportType, description, patientName) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const prompt = `You are an NGO healthcare case triage assistant.
Analyze the support request.
Return ONLY valid JSON.
Format:
{
  "category": "",
  "priority": "",
  "caseSummary": "",
  "recommendedTeam": "",
  "suggestedNextAction": ""
}

Rules:
Priority can only be: High, Medium, Low
Category examples: Cancer Support, Financial Assistance, Mental Health Support, Medical Information, Volunteer Support
Generate realistic NGO-oriented recommendations.
Return only JSON.
No markdown.
No explanations.

Support Request Details:
Patient Name: ${patientName}
Support Type: ${supportType}
Description: ${description}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().trim();
    
    // Remove markdown formatting if the model still includes it
    if (text.startsWith('\`\`\`json')) {
      text = text.substring(7);
    } else if (text.startsWith('\`\`\`')) {
      text = text.substring(3);
    }
    if (text.endsWith('\`\`\`')) {
      text = text.substring(0, text.length - 3);
    }
    
    const parsedJson = JSON.parse(text.trim());
    return parsedJson;
  } catch (error) {
    console.error('Error in generateTriageAssessment:', error);
    throw new Error('Failed to generate triage assessment from Gemini');
  }
};
