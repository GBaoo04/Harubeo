import React, { useEffect, useState } from "react";
import API from "../api";

const MenuPage = () => {
  const [foods, setFoods] = useState([]);
  const [quantities, setQuantities] = useState({});
  const categories = ["Thịt", "Hải sản", "Món viên", "Nước lẩu", "Rau"];

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const res = await API.get("/foods");
        setFoods(res.data);

        const initial = {};
        res.data.forEach((f) => (initial[f._id] = 0));
        setQuantities(initial);
      } catch (err) {
        console.error("Lỗi gọi món ăn:", err.message);
      }
    };

    fetchFoods();
  }, []);

  const increase = (id) => {
    setQuantities((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  };

  const decrease = (id) => {
    setQuantities((prev) => ({ ...prev, [id]: Math.max(prev[id] - 1, 0) }));
  };

  const handleSubmit = () => {
    const selectedFoods = foods.filter((food) => quantities[food._id] > 0);

    if (selectedFoods.length === 0) {
      alert("Vui lòng chọn ít nhất 1 món!");
      return;
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    selectedFoods.forEach((food) => {
      const index = cart.findIndex((item) => item._id === food._id);
      if (index >= 0) {
        cart[index].quantity += quantities[food._id];
      } else {
        cart.push({ ...food, quantity: quantities[food._id] });
      }
    });

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("✅ Đã thêm vào giỏ hàng!");

    // Reset lại số lượng
    const reset = {};
    foods.forEach((f) => (reset[f._id] = 0));
    setQuantities(reset);
  };

  return (
    <div className="container mt-4">
      {/* CSS trực tiếp */}
      <style>
        {`
          .img-food {
            width: 100%;
            height: 200px;
            object-fit: cover;
            border-top-left-radius: 6px;
            border-top-right-radius: 6px;
            transition: transform 0.3s ease;
          }

          .img-food:hover {
            transform: scale(1.05);
          }
        `}
      </style>

      <h2 className="mb-4 fw-bold text-dark">🍱 Menu Quán</h2>

      {/* Nút nhảy danh mục */}
      <div className="mb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() =>
              document.getElementById(cat)?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn btn-outline-dark btn-sm me-2"
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Danh sách món theo danh mục */}
      {categories.map((cat) => {
        const foodsByCat = foods.filter((f) => f.category === cat);
        if (foodsByCat.length === 0) return null;

        return (
          <div key={cat} className="mb-5" id={cat}>
            <h3
              className="fw-bold text-dark border-bottom pb-2 mb-3"
              style={{ fontSize: "1.5rem" }}
            >
              {cat}
            </h3>
            <div className="row">
              {foodsByCat.map((food) => (
                <div key={food._id} className="col-md-4 mb-4">
                  <div className="card h-100 shadow-sm">
                    <img
                      src={food.image || "https://via.placeholder.com/400x200"}
                      className="img-food"
                      alt={food.name}
                    />
                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title fw-bold text-dark">{food.name}</h5>
                      <p className="card-text text-muted mb-2">
                        💰 {Number(food.price).toLocaleString()} VND
                      </p>
                      <div className="d-flex align-items-center gap-2 mt-auto">
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => decrease(food._id)}
                        >
                          -
                        </button>
                        <span className="fw-semibold">{quantities[food._id]}</span>
                        <button
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => increase(food._id)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* Nút đặt món cố định góc phải */}
      <div
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: 9999,
        }}
      >
        <button
          className="btn btn-success shadow px-4 py-2 fs-5"
          onClick={handleSubmit}
        >
          📤 Đặt món
        </button>
      </div>
    </div>
  );
};

export default MenuPage;
