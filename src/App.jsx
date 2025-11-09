import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import RestaurantsPage from "./components/Restaurants";
import OrdersPage from "./components/Orders";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import axios from "axios";

// ✅ Base Axios configuration
axios.defaults.baseURL = "http://127.0.0.1:8000";
axios.defaults.headers.common["Content-Type"] = "application/json";

export default function App() {
  const [dark, setDark] = useState(true);
  const [demoUser, setDemoUser] = useState("nick"); // Default demo user (Admin)
  const location = useLocation();

  // ✅ Load dark mode preference
  useEffect(() => {
    const saved = localStorage.getItem("slooze-dark");
    if (saved !== null) setDark(saved === "1");
  }, []);

  // ✅ Apply dark mode class to <html>
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("slooze-dark", dark ? "1" : "0");
  }, [dark]);

  // ✅ Update axios header for role simulation
  useEffect(() => {
    if (demoUser) {
      axios.defaults.headers.common["X-User"] = demoUser;
    } else {
      delete axios.defaults.headers.common["X-User"];
    }
  }, [demoUser]);

  // ✅ Smooth scroll on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
      {/* ✅ Custom Navbar with added role dropdown */}
      <Navbar dark={dark} setDark={setDark}>
        <div className="ml-4">
          <select
            value={demoUser}
            onChange={(e) => setDemoUser(e.target.value)}
            className="rounded p-1 border dark:bg-gray-800 dark:border-gray-700 dark:text-white"
          >
            <option value="nick">Nick (Admin)</option>
            <option value="captain_marvel">Captain Marvel - Manager (India)</option>
            <option value="captain_america">Captain America - Manager (America)</option>
            <option value="thanos">Thanos - Member (India)</option>
            <option value="thor">Thor - Member (India)</option>
            <option value="travis">Travis - Member (America)</option>
          </select>
        </div>
      </Navbar>

      {/* ✅ Page Routing */}
      <main className="pt-24">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurants" element={<RestaurantsPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {/* ✅ Footer */}
      <Footer />
    </div>
  );
}
