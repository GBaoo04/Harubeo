import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MenuPage from "./pages/MenuPage";
import CartPage from "./pages/CartPage";
import SelectInfo from "./pages/SelectInfo";
import OrderStatusPage from "./pages/OrderStatusPage";
import Layout from "./components/Layout";

const App = () => {
  return (
    <Router>
      <Layout>
        <div style={{ paddingTop: "80px" }}>
          <Routes>
            <Route path="/" element={<SelectInfo />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/ordered" element={<OrderStatusPage />} />

          </Routes>
        </div>
      </Layout>
    </Router>
  );
};

export default App;
