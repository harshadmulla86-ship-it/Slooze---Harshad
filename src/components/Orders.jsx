import React, { useEffect, useState } from "react";
import axios from "axios";

const statusSteps = ["created", "accepted", "preparing", "out for delivery", "delivered"];

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/orders/");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000); // Poll every 5s for live updates
    return () => clearInterval(interval);
  }, []);

  const statusIndex = (status) => statusSteps.indexOf(status);

  return (
    <section className="max-w-7xl mx-auto px-4 pt-8 pb-12">
      <h2 className="text-3xl font-bold mb-6 text-black dark:text-white">Your Orders</h2>
      {loading ? (
        <p className="text-gray-600 dark:text-gray-300">Loading orders...</p>
      ) : orders.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300">No orders found.</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => {
            const currentStep = statusIndex(order.status);
            return (
              <div
                key={order.id}
                className="p-6 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl shadow hover:shadow-lg transition"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-cyan-500 dark:text-cyan-400">
                    Order #{order.id}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">Total: ₹{order.total}</p>
                </div>

                <ul className="mb-4 text-gray-700 dark:text-gray-300">
                  {order.items.map((item, idx) => (
                    <li key={idx}>
                      {item.item} - ₹{item.price}
                    </li>
                  ))}
                </ul>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                  <div
                    className="bg-green-500 h-4 rounded-full transition-all duration-500"
                    style={{ width: `${((currentStep + 1) / statusSteps.length) * 100}%` }}
                  />
                </div>

                {/* Status labels */}
                <div className="flex justify-between text-sm mt-1 text-gray-600 dark:text-gray-300">
                  {statusSteps.map((step, idx) => (
                    <span
                      key={idx}
                      className={`${
                        idx <= currentStep ? "font-semibold text-green-500 dark:text-green-400" : ""
                      }`}
                    >
                      {step}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
