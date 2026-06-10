# CareConnect AI

**Supporting Patients. Empowering Volunteers. Strengthening Healthcare Communities.**

CareConnect AI is a complete MERN Stack healthcare NGO support platform. It serves as a digital hub for patients to request support and for volunteers to register to help. The platform uses a local, rule-based AI engine to answer common healthcare NGO questions and automatically classify and prioritize support requests.

---

## Project Overview

CareConnect AI streamlines the workflow for healthcare NGOs by centralizing support requests and volunteer registrations. An AI-assisted chatbot provides immediate, intelligent responses to patient inquiries, and an AI Case Triage system automatically evaluates submitted support requests, assigning them a priority level and recommending the appropriate response team.

---

## Problem Statement

Healthcare NGOs often face an overwhelming volume of communications, including:
- Repeated support questions from patients and families.
- Urgent patient support requests requiring immediate attention.
- Numerous volunteer applications.

Many of these requests require immediate triage and prioritization before they can be effectively addressed. CareConnect AI aims to automate this initial sorting phase, reducing the administrative burden on NGO staff and ensuring that critical cases are handled promptly.

---

## Features

- **AI Healthcare Assistant**: A rule-based chatbot interface that answers common NGO healthcare questions dynamically.
- **AI Case Triage System**: Automatically evaluates submitted support requests to determine priority, assign a category, and recommend a support team.
- **Patient Support Request Form**: A professional, responsive form for patients to submit their needs.
- **Volunteer Registration**: A streamlined form for individuals to sign up and offer their skills.
- **Live Statistics**: Real-time display of total support requests, registered volunteers, and patients assisted.
- **Responsive UI**: A modern, clean, and healthcare-themed design optimized for all devices.

---

## Architecture

The project follows a standard MERN stack Single Page Application (SPA) architecture:

- **Frontend**: Built with React (Vite), using pure CSS for styling. It acts as the user interface, handling form submissions, chat interactions, and displaying triage results.
- **Backend**: Built with Node.js and Express.js, providing RESTful APIs to handle data processing, AI triage logic, and database operations.
- **Database**: MongoDB (via Mongoose) stores support requests, triage assessments, and volunteer registrations.

---

## Tech Stack

- **Frontend**: React (Vite), JavaScript, CSS, Lucide-React (Icons)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas, Mongoose
- **Deployment**: Vercel (Frontend), Render (Backend)
- **Communication**: REST APIs using Axios

---

## AI Healthcare Assistant

The platform features a real AI assistant powered by Google Gemini, designed to answer common inquiries regarding:
- Cancer Support
- Financial Assistance
- Mental Health
- Volunteer Opportunities
- Medical Guidance
- Caregiver Support

The system acts as an empathetic NGO healthcare support assistant, explicitly trained not to provide medical diagnoses, while guiding users toward support resources and community assistance.

---

## AI Case Triage System

When a support request is submitted, the backend automatically processes the request data via the Gemini API to generate a comprehensive, structured JSON triage assessment, which includes:
- **Category**: Classification of the request (e.g., Cancer Support, Financial Assistance).
- **Priority**: Urgency level (High, Medium, Low).
- **Case Summary**: A concise summary of the patient's needs.
- **Recommended Team**: The ideal NGO department to handle the case.
- **Suggested Next Action**: Actionable steps for the NGO staff.

This assessment is generated intelligently based on the text context, safely parsed on the backend, saved alongside the request in MongoDB, and displayed to the user upon submission.

---

## Database Design

### MongoDB Models

**1. SupportRequest**
- `name` (String)
- `age` (Number)
- `phone` (String)
- `email` (String)
- `supportType` (String)
- `description` (String)
- `aiAssessment` (Object containing Gemini triage results)
- `createdAt` (Timestamp)

**2. Volunteer**
- `name` (String)
- `email` (String)
- `phone` (String)
- `skills` (String)
- `availability` (String)
- `motivation` (String)
- `createdAt` (Timestamp)

---

## API Endpoints

### AI Services
- `POST /api/chat` - Interact with the Gemini AI chatbot assistant.
- `POST /api/triage` - Create a new support request and generate a Gemini AI triage assessment.

### Support Requests
- `GET /api/support` - Fetch all support requests.

### Volunteers
- `POST /api/volunteers` - Register a new volunteer.
- `GET /api/volunteers` - Fetch all registered volunteers.

### Statistics
- `GET /api/stats` - Retrieve aggregate statistics (total requests, total volunteers, patients assisted).

---

## Installation Steps

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account (or local MongoDB instance)
- Google Gemini API Key

### Environment Variables

**Backend (`backend/.env`)**
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key_here
```

**Frontend (`frontend/.env`)**
```env
VITE_API_URL=http://localhost:5000/api
```

### Local Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "CareConnect AI 2"
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

The frontend will be available at `http://localhost:5173` and the backend at `http://localhost:5000`.

---

## Deployment Instructions

### Backend (Render)
1. Push your code to GitHub.
2. Create a new Web Service on Render.
3. Connect your repository and select the `backend` folder as the Root Directory.
4. Set the Build Command to `npm install` and the Start Command to `npm start`.
5. Add the `MONGO_URI` environment variable.

### Frontend (Vercel)
1. Import the project into Vercel.
2. Set the Framework Preset to Vite.
3. Set the Root Directory to `frontend`.
4. Add the `VITE_API_URL` environment variable pointing to your deployed backend URL (e.g., `https://your-backend.onrender.com/api`).
5. Deploy.

---

## Future Enhancements

- **Admin Dashboard**: Implement a secure dashboard for NGO staff to view, manage, and update the status of support requests and volunteer applications.
- **Advanced NLP**: Upgrade the AI engine from rule-based to a lightweight machine learning model for more nuanced intent recognition.
- **Email Notifications**: Automatically send confirmation emails to users upon request submission or volunteer registration.
- **Multilingual Support**: Add localization to support diverse user demographics.

---
