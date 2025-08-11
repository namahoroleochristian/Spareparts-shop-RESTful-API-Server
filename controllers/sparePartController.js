import sparePartModel from "../models/sparePartModel.js";


//create the spare parts
export const createSparePart = async (req, res) => {
  try {
    const { name, category, unit } = req.body;

    // Optional: Check if the part already exists
    const existing = await sparePartModel.findOne({ name });
    if (existing) {
      return res.status(400).json({ message: 'Spare part already exists' });
    }

    const sparePart = new sparePartModel({ name, category, unit });
    await sparePart.save();

    res.status(201).json(sparePart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Get all spare parts
export const getAllSpareParts = async (req, res) => {
  try {
    const parts = await sparePartModel.find();
    res.json(parts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
