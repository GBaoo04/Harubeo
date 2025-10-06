// src/user/pages/SelectInfo.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SelectInfo = () => {
  const [userName, setUserName] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const navigate = useNavigate();

  const handleContinue = () => {
    if (!userName || !tableNumber) {
      alert("Vui lòng nhập đầy đủ thông tin.");
      return;
    }
    localStorage.setItem("userName", userName);
    localStorage.setItem("tableNumber", tableNumber);
    navigate("/menu");
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h3 className="text-center mb-4">🔖 Thông tin khách hàng</h3>
        <div className="mb-3">
          <label className="form-label">👤 Tên của bạn:</label>
          <input
            type="text"
            className="form-control"
            placeholder="Nhập tên của bạn..."
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">🍽 Số bàn:</label>
          <input
            type="text"
            className="form-control"
            placeholder="Nhập số bàn..."
            value={tableNumber}
            onChange={(e) => setTableNumber(e.target.value)}
          />
        </div>
        <button className="btn btn-primary w-100" onClick={handleContinue}>
          Xác nhận thông tin
        </button>
      </div>
    </div>
  );
};

export default SelectInfo;
