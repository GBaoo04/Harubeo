import React, { useEffect, useState } from "react";
import API from "../api";

const OrderStatusPage = () => {
  const [orders, setOrders] = useState([]);
  const tableNumber = localStorage.getItem("tableNumber");
  const userName = localStorage.getItem("userName");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get("/orders");
        const filtered = res.data.filter(
          (o) =>
            o.tableNumber === tableNumber &&
            o.userName === userName &&
            o.items &&
            o.items.length > 0 // ✅ lọc đơn có món
        );
        setOrders(filtered);
      } catch (err) {
        console.error("❌ Lỗi khi lấy đơn hàng:", err.message);
      }
    };

    fetchOrders();
    const interval = setInterval(fetchOrders, 5000); // Tự động cập nhật mỗi 5s
    return () => clearInterval(interval);
  }, [tableNumber, userName]);

  if (orders.length === 0) {
    return (
      <div className="container mt-4">
        <h4>📦 Trạng thái đơn hàng</h4>
        <p>Không tìm thấy đơn hàng nào của bạn!</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h4 className="mb-4">📦 Trạng thái đơn hàng</h4>

      {orders.map((order) => (
        <div key={order._id} className="mb-4 border rounded p-3 bg-light shadow-sm">
          <ul className="list-group">
            {order.items.map((item, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  🍽 <strong>{item.name}</strong> <br />
                  SL: {item.quantity} | 💰 {item.price?.toLocaleString()} VND
                </div>
                <span
                  className={`badge rounded-pill ${
                    item.status === "served" ? "bg-success" : "bg-warning text-dark"
                  }`}
                >
                  {item.status === "served" ? "Đã ra món" : "Chưa ra"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default OrderStatusPage;
