import mongoose from "mongoose";

const stockOutSchema = new mongoose.Schema({
  sparePart: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "SparePart",
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  unitPrice: {
    type: Number,
    required: true,
  },
  totalPrice: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    required: true,
  }
}, { timestamps: true });

const StockOutModel = mongoose.model("StockOut", stockOutSchema);

export default StockOutModel;
