import React from "react";
import ReactDOM from "react-dom/client";

import UserApp from "./user/App";
import AdminApp from "./admin/App";

const role = process.env.REACT_APP_ROLE;
console.log("🔥 ROLE:", role); // Kiểm tra log khi chạy

const App = role === "admin" ? <AdminApp /> : <UserApp />;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(App);
