import React, { useEffect, useState } from "react";
import axios from "axios";

// Define order stages
const ORDER_STAGES = ["created", "accepted", "preparing", "out for delivery", "delivered"];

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

  // Poll backend every 2 seconds
  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 2000);
    return () => clearInterval(interval);
  }, []);

  const getStageIndex = (status) => ORDER_STAGES.indexOf(status);

  return (
    <section className="max-w-7xl mx-auto px-4 pt-8 pb-12">
      <h2 className="text-3xl font-bold mb-6 text-black dark:text-white">Your Orders</h2>

      {loading ? (
        <p className="text-gray-600 dark:text-gray-300">Loading orders...</p>
      ) : orders.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300">No orders found.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const stageIndex = getStageIndex(order.status);
            const progressPercent = ((stageIndex + 1) / ORDER_STAGES.length) * 100;

            return (
              <div
                key={order.id}
                className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl"
              >
                <h3 className="font-semibold text-cyan-500 dark:text-cyan-400">
                  Order #{order.id}
                </h3>
                <p className="text-gray-700 dark:text-gray-300">Status: {order.status}</p>
                <p className="text-gray-700 dark:text-gray-300">
                  Total: ${order.total.toFixed(2)}
                </p>

                <ul className="mt-2 text-gray-700 dark:text-gray-300">
                  {order.items.map((item, idx) => (
                    <li key={idx}>
                      {item.item} - ${item.price}
                    </li>
                  ))}
                </ul>

                {/* Live progress bar */}
                <div className="mt-4 h-2 w-full bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                  <div
                    className="h-2 bg-cyan-400 dark:bg-cyan-500 transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>

                {/* Stage labels */}
                <div className="flex justify-between text-xs mt-1 text-gray-500 dark:text-gray-400">
                  {ORDER_STAGES.map((stage) => (
                    <span key={stage}>{stage}</span>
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
