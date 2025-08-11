import express from 'express';
import { createSparePart, getAllSpareParts } from '../controllers/sparePartController.js';

const router = express.Router();

router.post("/create", createSparePart);
router.get('/view', getAllSpareParts);

export default router;