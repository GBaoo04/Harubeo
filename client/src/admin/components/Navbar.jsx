import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">Harubeo Admin</Link>
      <div className="navbar-nav">
        <Link className="nav-link" to="/admin/foods">Quản lý món ăn</Link>
        <Link className="nav-link" to="/admin/orders">Đơn hàng</Link>
      </div>
    </nav>
  );
};

export default Navbar;
