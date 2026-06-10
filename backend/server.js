import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import dns from 'dns';
import connectDB from './config/db.js';
import supportRoutes from './routes/supportRoutes.js';

dns.setDefaultResultOrder('ipv4first');
import volunteerRoutes from './routes/volunteerRoutes.js';
import statsRoutes from './routes/statsRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import triageRoutes from './routes/triageRoutes.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
connectDB();

// Routes
app.use('/api/support', supportRoutes);
app.use('/api/volunteers', volunteerRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/triage', triageRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('CareConnect AI Backend API');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
