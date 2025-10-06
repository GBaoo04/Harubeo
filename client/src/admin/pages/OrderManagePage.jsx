import React, { useEffect, useState } from "react";
import API from "../api";

const OrderManagePage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get("/orders");
        setOrders(res.data);
      } catch (err) {
        console.error("Lỗi lấy đơn hàng:", err.message);
      }
    };
    fetchOrders();
  }, []);

  const updateStatus = async (orderId, itemIndex) => {
    await API.put(`/orders/item-status/${orderId}/${itemIndex}`, {
      status: "served",
    });
    const updated = await API.get("/orders");
    setOrders(updated.data);
  };

  const confirmTablePayment = async (tableNumber) => {
    const res = await API.put(`/orders/table/${tableNumber}/complete`);
    alert(
      `✅ Đã thanh toán bàn ${tableNumber} - Tổng tiền: ${res.data.totalAmount.toLocaleString()}đ`
    );
    const updated = await API.get("/orders");
    setOrders(updated.data);
  };

  const handleDeleteItem = async (orderId, itemIndex) => {
    if (!window.confirm("Bạn có chắc muốn xoá món này khỏi đơn hàng?")) return;

    try {
      await API.delete(`/orders/item/${orderId}/${itemIndex}`);
      const updated = await API.get("/orders");
      setOrders(updated.data);
    } catch (err) {
      console.error("❌ Lỗi xoá món:", err);
      alert("Không thể xoá món trong đơn hàng!");
    }
  };

  const groupOrdersByTable = () => {
    const grouped = {};
    orders.forEach((o) => {
      if (!grouped[o.tableNumber]) grouped[o.tableNumber] = [];
      grouped[o.tableNumber].push(o);
    });
    return grouped;
  };

  const calculateTotal = (items = []) =>
    items.reduce((sum, item) => {
      const price = Number(item.price || 0);
      const quantity = Number(item.quantity || 0);
      return sum + price * quantity;
    }, 0);

  const grouped = groupOrdersByTable();

  return (
    <div className="container mt-4">
      <h4 className="mb-4">📋 Quản lý đơn hàng theo bàn</h4>

      {Object.entries(grouped).map(([tableNumber, tableOrders]) => {
        const isPaid = tableOrders.every((o) => o.isPaid);
        const allItems = tableOrders.flatMap((o) => o.items);
        const total = calculateTotal(allItems);

        return (
          <div
            key={tableNumber}
            className="border rounded bg-light p-3 mb-4"
          >
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h5>🪑 Bàn {tableNumber}</h5>
                <p>
                  <strong>Tổng tiền:</strong> {total.toLocaleString()}đ
                </p>
                <p>
                  <strong>Trạng thái:</strong>{" "}
                  {isPaid ? (
                    <span className="text-success">Đã thanh toán</span>
                  ) : (
                    <span className="text-danger">Chưa thanh toán</span>
                  )}
                </p>
              </div>
              {!isPaid && (
                <button
                  className="btn btn-danger"
                  onClick={() => confirmTablePayment(tableNumber)}
                >
                  💳 Thanh toán
                </button>
              )}
            </div>

            {tableOrders.map((order) => (
              <div key={order._id}>
                <ul className="mt-3">
                  {order.items.map((item, index) => (
                    <li
                      key={`${order._id}-${index}`}
                      className="d-flex justify-content-between border-bottom py-2"
                    >
                      <span>
                        {item.name} - SL: {item.quantity} - Giá:{" "}
                        {(item.price || 0).toLocaleString()}đ
                      </span>
                      <div className="d-flex gap-2">
                        {item.status === "served" ? (
                          <span className="badge bg-success">Đã ra món</span>
                        ) : (
                          <button
                            className="btn btn-sm btn-outline-success"
                            onClick={() => updateStatus(order._id, index)}
                          >
                            Đánh dấu đã ra món
                          </button>
                        )}
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDeleteItem(order._id, index)}
                        >
                          ❌
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
};

export default OrderManagePage;
