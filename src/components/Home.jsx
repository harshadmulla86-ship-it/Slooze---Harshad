import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="max-w-7xl mx-auto px-4 pt-8 pb-12">
      <h1 className="text-4xl font-bold mb-6 text-black dark:text-white">
        Welcome to Slooze Food Ordering
      </h1>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        Browse top restaurants, place orders, and track them in real-time with live updates.
      </p>

      <div className="flex flex-wrap gap-4">
        <Link
          to="/restaurants"
          className="bg-cyan-400 text-white px-6 py-3 rounded hover:bg-cyan-500 transition"
        >
          View Restaurants
        </Link>
        <Link
          to="/orders"
          className="bg-gray-700 dark:bg-gray-600 text-white px-6 py-3 rounded hover:bg-gray-800 transition"
        >
          My Orders
        </Link>
      </div>
    </section>
  );
}
