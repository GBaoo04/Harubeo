import React, { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";

const AdminPage = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const res = await API.get("/orders");
    setOrders(res.data);
  };

  const updateStatus = async (orderId, itemIndex) => {
    const order = orders.find((o) => o._id === orderId);
    order.items[itemIndex].status = "served";

    await API.put(`/orders/item-status/${orderId}/${itemIndex}`, {
      status: "served",
    });

    fetchOrders();
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h4 className="mb-3">📋 Danh sách đơn hàng</h4>
        {orders.length === 0 ? (
          <p>Chưa có đơn hàng nào.</p>
        ) : (
          orders.map((order) => (
            <div key={order._id} className="border p-3 mb-3 rounded">
              <p><strong>Khách:</strong> {order.userName} | <strong>Bàn:</strong> {order.tableNumber}</p>
              <ul>
                {order.items.map((item, index) => (
                  <li key={index} className="d-flex justify-content-between align-items-center">
                    {item.name} - SL: {item.quantity}
                    <span>
                      {item.status === "served" ? (
                        <span className="badge bg-success">Đã ra món</span>
                      ) : (
                        <button
                          className="btn btn-sm btn-outline-success"
                          onClick={() => updateStatus(order._id, index)}
                        >
                          Đánh dấu ra món
                        </button>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default AdminPage;
