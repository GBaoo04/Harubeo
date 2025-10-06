import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import FoodManagePage from "./pages/FoodManagePage";
import OrderManagePage from "./pages/OrderManagePage";
import Layout from "./components/Layout";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route
          path="/admin/*"
          element={
            <Layout>
              <Routes>
                <Route path="foods" element={<FoodManagePage />} />
                <Route path="orders" element={<OrderManagePage />} />
              </Routes>
            </Layout>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
