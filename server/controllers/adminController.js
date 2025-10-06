import Admin from "../models/Admin.js";

export const loginAdmin = async (req, res) => {
  const { username, password } = req.body;

  try {
    const admin = await Admin.findOne({ username, password });
    if (!admin) {
      return res.status(401).json({ success: false, message: "Sai tài khoản" });
    }

    res.json({ success: true, token: "fake-jwt-token" }); // giả lập token
  } catch (error) {
    res.status(500).json({ success: false, message: "Lỗi server" });
  }
};
