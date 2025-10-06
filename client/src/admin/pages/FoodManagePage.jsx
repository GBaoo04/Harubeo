import React, { useEffect, useState } from "react";
import API from "../api";

const FoodManagePage = () => {
  const [foods, setFoods] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", category: "" });
  const [selectedImage, setSelectedImage] = useState(null);
  const [editId, setEditId] = useState(null);

  const fetchFoods = async () => {
    const res = await API.get("/foods");
    setFoods(res.data);
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleImage = (e) => setSelectedImage(e.target.files[0]);

  const uploadImage = async () => {
    if (!selectedImage) return "";
    const formData = new FormData();
    formData.append("image", selectedImage);
    const res = await API.post("/foods/upload", formData);
    return res.data.imageUrl;
  };

  const handleSubmit = async () => {
    if (!form.name || !form.price || !form.category) {
      return alert("Vui lòng nhập đầy đủ thông tin món ăn!");
    }

    const imageUrl = await uploadImage();
    const payload = {
      name: form.name,
      price: form.price,
      category: form.category,
      image: imageUrl || form.image || "", // fallback nếu không chọn lại ảnh
    };

    if (editId) {
      await API.put(`/foods/${editId}`, payload);
    } else {
      await API.post("/foods", payload);
    }

    // Reset form
    setForm({ name: "", price: "", category: "" });
    setSelectedImage(null);
    setEditId(null);
    fetchFoods();
  };

  const handleEdit = (food) => {
    setForm({
      name: food.name,
      price: food.price,
      category: food.category,
      image: food.image,
    });
    setEditId(food._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa món này?")) {
      await API.delete(`/foods/${id}`);
      fetchFoods();
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">📋 Quản lý món ăn</h3>

      <div className="border p-3 mb-4 rounded bg-light">
        <input
          placeholder="Tên món"
          name="name"
          value={form.name}
          onChange={handleChange}
          className="form-control mb-2"
        />
        <input
          placeholder="Giá tiền"
          name="price"
          value={form.price}
          onChange={handleChange}
          type="number"
          className="form-control mb-2"
        />
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="form-control mb-2"
        >
          <option value="">-- Chọn loại --</option>
          <option value="Thịt">Thịt</option>
          <option value="Hải sản">Hải sản</option>
          <option value="Món viên">Món viên</option>
          <option value="Nước lẩu">Nước lẩu</option>
          <option value="Rau">Rau</option>
        </select>
        <input type="file" onChange={handleImage} className="form-control mb-3" />
        <button className="btn btn-primary" onClick={handleSubmit}>
          {editId ? "Cập nhật món ăn" : "Thêm món ăn"}
        </button>
      </div>

      {/* Danh sách món */}
      <div>
        {foods.map((f) => (
          <div
            key={f._id}
            className="d-flex align-items-center justify-content-between border p-2 mb-2 rounded"
          >
            <div className="d-flex align-items-center gap-3">
              <img
                src={f.image}
                alt={f.name}
                width="70"
                height="70"
                style={{ objectFit: "cover" }}
              />
              <div>
                <h6 className="mb-1">{f.name}</h6>
                <small>
                  💰 {Number(f.price).toLocaleString()}₫ | Loại: {f.category}
                </small>
              </div>
            </div>
            <div>
              <button
                onClick={() => handleEdit(f)}
                className="btn btn-sm btn-warning me-2"
              >
                ✏️ Sửa
              </button>
              <button
                onClick={() => handleDelete(f._id)}
                className="btn btn-sm btn-danger"
              >
                🗑️ Xóa
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodManagePage;
