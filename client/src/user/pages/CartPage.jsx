import React, { useEffect, useState } from "react";
import API from "../api";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [userName, setUserName] = useState("");
  const [tableNumber, setTableNumber] = useState("");

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);

    const name = localStorage.getItem("userName");
    const table = localStorage.getItem("tableNumber");
    setUserName(name || "");
    setTableNumber(table || "");
  }, []);

  const updateQuantity = (id, delta) => {
    const updated = [...cartItems];
    const index = updated.findIndex((item) => item._id === id);
    if (index >= 0) {
      updated[index].quantity += delta;
      if (updated[index].quantity <= 0) {
        updated.splice(index, 1);
      }
      setCartItems(updated);
      localStorage.setItem("cart", JSON.stringify(updated));
    }
  };

  const removeItem = (id) => {
    const updated = cartItems.filter((item) => item._id !== id);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const handleSubmitOrder = async () => {
    if (!userName || !tableNumber || cartItems.length === 0) {
      return alert("❗ Vui lòng điền thông tin và chọn món!");
    }

    try {
      await API.post("/orders", {
        userName,
        tableNumber,
        items: cartItems.map((item) => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          status: "pending",
        })),
      });

      alert("✅ Đặt món thành công!");
      setCartItems([]);
      localStorage.removeItem("cart");
    } catch (err) {
      console.error("❌ Lỗi gửi đơn hàng:", err);
      alert("Gửi đơn hàng thất bại!");
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">🛒 Giỏ hàng</h3>

      {cartItems.length === 0 ? (
        <p className="text-muted">Chưa có món nào trong giỏ hàng.</p>
      ) : (
        <ul className="list-group mb-4">
          {cartItems.map((item) => (
            <li
              key={item._id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <strong>{item.name}</strong> <br />
                <span className="text-muted">
                  💰 {(item.price || 0).toLocaleString()} VND
                </span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <button
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => updateQuantity(item._id, -1)}
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => updateQuantity(item._id, 1)}
                >
                  +
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => removeItem(item._id)}
                >
                  ❌
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mb-3 text-muted">
        👤 <strong>{userName}</strong> | 🪑 Bàn <strong>{tableNumber}</strong>
      </div>

      <button
        className="btn btn-success"
        disabled={cartItems.length === 0}
        onClick={handleSubmitOrder}
      >
        📤 Gửi đơn hàng
      </button>
    </div>
  );
};

export default CartPage;
