import stockInModel from "../models/stockInModel.js";

// Create new stock in
export const createStockIn = async (req, res) => {
  try {
    const { sparePart, quantity, unitPrice, date, remarks } = req.body;
    const totalPrice = quantity * unitPrice;
    const stockIn = new stockInModel({ sparePart, quantity, unitPrice, totalPrice, date, remarks });
    await stockIn.save();
    res.status(201).json(stockIn);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
