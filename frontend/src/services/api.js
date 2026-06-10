import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const submitSupportRequest = async (data) => {
  const response = await axios.post(`${API_URL}/triage`, data);
  return response.data;
};

export const sendChatMessage = async (message) => {
  const response = await axios.post(`${API_URL}/chat`, { message });
  return response.data;
};

export const registerVolunteer = async (data) => {
  const response = await axios.post(`${API_URL}/volunteers`, data);
  return response.data;
};

export const getStats = async () => {
  const response = await axios.get(`${API_URL}/stats`);
  return response.data;
};
