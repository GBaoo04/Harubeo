import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await API.post("/admins/login", {
        username: username.trim(),
        password: password.trim(),
      });

      if (res.data.success) {
        alert("✅ Đăng nhập thành công!");
        localStorage.setItem("adminToken", res.data.token);
        navigate("/admin/foods");
      } else {
        setError(res.data.message || "Đăng nhập thất bại");
      }
    } catch (err) {
      console.error("❌ Lỗi đăng nhập:", err);
      setError("❌ Không thể kết nối đến server.");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h2 className="mb-4">🔐 Đăng nhập Admin</h2>
      {error && (
        <div className="alert alert-danger d-flex align-items-center" role="alert">
          <span className="me-2">❌</span> {error}
        </div>
      )}
      <form onSubmit={handleLogin}>
        <div className="mb-3">
          <label htmlFor="username">Tên đăng nhập</label>
          <input
            type="text"
            id="username"
            className="form-control"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password">Mật khẩu</label>
          <input
            type="password"
            id="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-dark w-100">
          Đăng nhập
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
