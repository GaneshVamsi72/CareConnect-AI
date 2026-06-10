import express from 'express';
import { getSupportRequests } from '../controllers/supportController.js';

const router = express.Router();

router.get('/', getSupportRequests);

export default router;
