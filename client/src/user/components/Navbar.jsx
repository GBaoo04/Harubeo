import React from "react";
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

const Navbar = () => {
  const userName = localStorage.getItem("userName") || "Khách";
  const tableNumber = localStorage.getItem("tableNumber") || "--";

  return (
    <nav
      className="d-flex justify-content-between align-items-center px-4 py-2 shadow"
      style={{
        backgroundColor: "#1e1e2f",
        color: "#fff",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        height: "70px"
      }}
    >
      {/* Logo + Tên thương hiệu */}
      <div className="d-flex align-items-center gap-3">
        <img
          src="/logo.png"
          alt="Logo"
          width="40"
          height="40"
          className="rounded-circle border border-light"
          style={{ objectFit: "cover" }}
        />
        <span className="fw-bold fs-4 text-warning">Harubeo Food</span>
      </div>

      {/* Liên kết chức năng */}
      <div className="d-flex align-items-center gap-4">
        <Link className="text-white text-decoration-none" to="/menu">
          🍽 Thực đơn
        </Link>
        <Link className="text-white text-decoration-none" to="/cart">
          🛒 Giỏ hàng
        </Link>
        <Link className="text-white text-decoration-none" to="/ordered">
          🧾 Đơn đã đặt
        </Link>
        <span className="text-light small">
          👤 {userName} | 🪑 Bàn {tableNumber}
        </span>
      </div>
    </nav>
  );
};

export default Navbar;
