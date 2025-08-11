import express from 'express';
import { createStockIn } from '../controllers/stockInController.js';

const router = express.Router();

// POST /api/stockin
router.post('/create', createStockIn);

export default router;
