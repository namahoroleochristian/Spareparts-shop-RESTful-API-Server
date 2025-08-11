import express from 'express';
import {
  createStockOut,
  getAllStockOuts,
  getStockOutById,
  updateStockOut,
  deleteStockOut
} from '../controllers/stockOutController.js';

const router = express.Router();

router.post('/create', createStockOut);           // Create
router.get('/', getAllStockOuts);           // Read All
router.get('/view/:id', getStockOutById);        // Read One
router.put('/update/:id', updateStockOut);         // Update
router.delete('/:id', deleteStockOut);      // Delete

export default router;
