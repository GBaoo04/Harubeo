import express from "express";
import Food from "../models/Food.js";
import multer from "multer";
import path from "path";
import fs from "fs";

const router = express.Router();

// ✅ Đảm bảo thư mục uploads tồn tại
const uploadDir = "uploads/";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// ✅ Cấu hình multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

/* ------------------ ROUTES ------------------ */

// ✅ Upload ảnh
router.post("/upload", upload.single("image"), (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "Không có file ảnh" });
    const imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
    res.json({ imageUrl });
  } catch (err) {
    console.error("❌ Upload ảnh thất bại:", err);
    res.status(500).json({ error: "Upload ảnh thất bại" });
  }
});

// ✅ Thêm món ăn
router.post("/", async (req, res) => {
  try {
    const { name, price, category, image } = req.body;
    if (!name || !price || !category || !image) {
      return res.status(400).json({ error: "Thiếu thông tin món ăn" });
    }
    const newFood = await Food.create({ name, price, category, image });
    res.status(201).json(newFood);
  } catch (err) {
    console.error("❌ Thêm món ăn thất bại:", err);
    res.status(500).json({ error: "Lỗi khi thêm món ăn" });
  }
});

// ✅ Lấy danh sách món ăn
router.get("/", async (req, res) => {
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (err) {
    res.status(500).json({ error: "Lỗi khi lấy danh sách món ăn" });
  }
});

// ✅ Xóa món ăn theo ID
router.delete("/:id", async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) return res.status(404).json({ error: "Món ăn không tồn tại" });
    res.json({ message: "Đã xóa món ăn" });
  } catch (err) {
    res.status(500).json({ error: "Lỗi khi xóa món ăn" });
  }
});

// ✅ Cập nhật món ăn theo ID
router.put("/:id", async (req, res) => {
  try {
    const { name, price, category, image } = req.body;
    const updatedFood = await Food.findByIdAndUpdate(
      req.params.id,
      { name, price, category, image },
      { new: true }
    );
    if (!updatedFood) return res.status(404).json({ error: "Không tìm thấy món ăn" });
    res.json(updatedFood);
  } catch (err) {
    res.status(500).json({ error: "Lỗi khi cập nhật món ăn" });
  }
});

export default router;
