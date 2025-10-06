import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";

// ✅ Import router
import adminRoutes from "./routers/adminRoutes.js";
import foodRoutes from "./routers/foodRoutes.js";
import orderRoutes from "./routers/orderRoutes.js";
import userRoutes from "./routers/userRoutes.js";

dotenv.config();

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Cho phép truy cập ảnh tĩnh (ảnh món ăn upload lên)
app.use("/uploads", express.static(path.join(path.resolve(), "uploads")));

// ✅ Sử dụng các route API
app.use("/api/admins", adminRoutes);
app.use("/api/foods", foodRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/users", userRoutes);

// ✅ Kết nối MongoDB
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Kết nối MongoDB thành công");
    app.listen(PORT, () => {
      console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Kết nối MongoDB thất bại:", err);
  });
