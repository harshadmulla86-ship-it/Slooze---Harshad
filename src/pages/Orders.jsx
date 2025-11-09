import React, { useEffect, useState } from "react";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/orders")
      .then((res) => res.json())
      .then(setOrders);
  }, []);

  const cancelOrder = async (id) => {
    await fetch(`http://127.0.0.1:8000/orders/${id}`, {
      method: "DELETE",
    });
    setOrders(orders.filter((o) => o.id !== id));
  };

  return (
    <section className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-black dark:text-white">
        My Orders
      </h1>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <div className="grid gap-4">
          {orders.map((o) => (
            <div
              key={o.id}
              className="border rounded-xl p-4 shadow flex justify-between items-center"
            >
              <div>
                <h2 className="text-xl font-semibold">
                  Order #{o.id.slice(0, 5)}
                </h2>
                <p>Status: {o.status}</p>
              </div>
              <button
                onClick={() => cancelOrder(o.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Cancel
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
