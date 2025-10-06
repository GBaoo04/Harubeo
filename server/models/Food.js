import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,  // VD: Thịt, Hải sản, Món viên, Rau, Nước lẩu
  image: String      // Link ảnh đã upload lên server
});

const Food = mongoose.model("Food", foodSchema);
export default Food;
