// src/admin/index.jsx
import 'bootstrap/dist/css/bootstrap.min.css'; // ⚠️ BẮT BUỘC để có giao diện đẹp
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
