import mongoose from "mongoose";

const stockInSchema = new mongoose.Schema({
  sparePart: { type: mongoose.Schema.Types.ObjectId, ref: 'SparePart', required: true },
  quantity: { type: Number, required: true },
  unitPrice: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  remarks: { type: String }
}, { timestamps: true });

export default mongoose.model('StockIn', stockInSchema);
