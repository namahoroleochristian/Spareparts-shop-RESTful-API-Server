import StockOutModel from "../models/stockoutModel.js";

// Create stock out
export const createStockOut = async (req, res) => {
  try {
    const { sparePart, quantity, unitPrice, date, status } = req.body;
    const totalPrice = quantity * unitPrice;
    const stockOut = new StockOutModel({ sparePart, quantity, unitPrice, totalPrice, date, status });
    await stockOut.save();
    res.status(201).json(stockOut);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all stock outs
export const getAllStockOuts = async (req, res) => {
  try {
    const stockOuts = await StockOutModel.find().populate('sparePart');
    res.json(stockOuts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get one stock out
export const getStockOutById = async (req, res) => {
  try {
    const stockOut = await StockOutModel.findById(req.params.id).populate('sparePart');
    if (!stockOut) return res.status(404).json({ message: "Not found" });
    res.json(stockOut);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update stock out
export const updateStockOut = async (req, res) => {
  try {
    const { sparePart, quantity, unitPrice, date, status } = req.body;
    const totalPrice = quantity * unitPrice;
    const updated = await StockOutModel.findByIdAndUpdate(
      req.params.id,
      { sparePart, quantity, unitPrice, totalPrice, date, status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete stock out
export const deleteStockOut = async (req, res) => {
  try {
    await StockOutModel.findByIdAndDelete(req.params.id);
    res.json({ message: "Stock out deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
