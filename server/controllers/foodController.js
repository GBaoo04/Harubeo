import Food from "../models/Food.js";

export const getFoods = async (req, res) => {
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: "Lỗi lấy danh sách món ăn" });
  }
};

export const addFood = async (req, res) => {
  try {
    const { name, price, category, image } = req.body; // ✅ thêm category, image
    const newFood = new Food({ name, price, category, image }); // ✅ lưu thêm 2 trường
    await newFood.save();
    res.status(201).json(newFood);
  } catch (err) {
    res.status(400).json({ message: "Lỗi thêm món ăn" });
  }
};
