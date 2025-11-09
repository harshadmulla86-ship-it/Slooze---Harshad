import React, { useState, useEffect } from "react";
import axios from "axios";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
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

  // Poll orders every 3 seconds for live tracking
  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 pt-8 pb-12">
      <h2 className="text-3xl font-bold mb-6 text-black dark:text-white">
        Your Orders
      </h2>
      {loading ? (
        <p className="text-gray-600 dark:text-gray-300">Loading orders...</p>
      ) : orders.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300">No orders found.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div
              key={o.id}
              className="p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg"
            >
              <h3 className="font-semibold text-cyan-500 dark:text-cyan-400">
                Order #{o.id}
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mt-1">
                Total: ${o.total.toFixed(2)} | Status: {o.status}
              </p>
              <ul className="mt-2 text-gray-700 dark:text-gray-300">
                {o.items.map((item, idx) => (
                  <li key={idx}>
                    {item.item} - ${item.price}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
