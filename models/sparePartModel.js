import mongoose from "mongoose";

const sparePartSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String },
  unit: { type: String }
}, { timestamps: true });

export default mongoose.model('SparePart', sparePartSchema);
