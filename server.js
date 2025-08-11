import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import sparePartRoutes from "./routes/sparePartRoutes.js"
import stockInRoutes from "./routes/stockInRoutes.js"
import stockOutRoutes from "./routes/stockOutRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

dotenv.config();

app.use(express.json());
app.use(cors());
connectDB();

app.use("/api/sparepart", sparePartRoutes);
app.use("/api/stockin", stockInRoutes);
app.use("/api/stockout", stockOutRoutes);
app.use("/api/auth", authRoutes);


const PORT = process.env.PORT || 7000;

app.listen(PORT, () => { console.log(`the server is running on the port ${PORT}`);
 })