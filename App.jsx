import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Search from "./pages/Search";
import Help from "./pages/Help";
import Cart from "./pages/Cart";
import RestaurantPage from "./pages/RestaurantPage";

export default function App() {
  const [cart, setCart] = useState([]);
  const cartCount = cart.reduce((s, c) => s + c.qty, 0);

  return (
    <Router>
      <div className="app-root">
        <Navbar cartCount={cartCount} />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/help" element={<Help />} />
            <Route
              path="/cart"
              element={<Cart cart={cart} setCart={setCart} />}
            />
            <Route
              path="/restaurant/:id"
              element={<RestaurantPage cart={cart} setCart={setCart} />}
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
