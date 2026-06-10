import express from 'express';
import { createTriageRequest } from '../controllers/triageController.js';

const router = express.Router();

router.post('/', createTriageRequest);

export default router;
