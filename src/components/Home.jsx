import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, ShoppingCart, Clock, Truck } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: <Sparkles className="w-10 h-10 text-cyan-400" />,
      title: "Top Restaurants",
      desc: "Browse highly rated restaurants with detailed menus.",
    },
    {
      icon: <ShoppingCart className="w-10 h-10 text-cyan-400" />,
      title: "Easy Ordering",
      desc: "Place your order in a few clicks with live menu updates.",
    },
    {
      icon: <Clock className="w-10 h-10 text-cyan-400" />,
      title: "Real-Time Tracking",
      desc: "Track your orders live from preparation to delivery.",
    },
    {
      icon: <Truck className="w-10 h-10 text-cyan-400" />,
      title: "Fast Delivery",
      desc: "Get your food delivered quickly and reliably.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 pt-12 pb-20">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-black dark:text-white">
          Welcome to Slooze Food Ordering
        </h1>
        <p className="text-gray-700 dark:text-gray-300 text-lg md:text-xl mb-6">
          Browse top restaurants, place orders, and track them in real-time with live updates.
        </p>

        <div className="flex justify-center flex-wrap gap-4">
          <Link
            to="/restaurants"
            className="bg-cyan-400 text-white px-6 py-3 rounded-lg hover:bg-cyan-500 transition"
          >
            View Restaurants
          </Link>
          <Link
            to="/orders"
            className="bg-gray-700 dark:bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
          >
            My Orders
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((f, idx) => (
          <motion.div
            key={idx}
            className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
          >
            <div className="mb-4">{f.icon}</div>
            <h3 className="text-xl font-semibold mb-2 text-black dark:text-white">
              {f.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">{f.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Call to Action Section */}
      <motion.div
        className="mt-16 p-8 bg-cyan-400 dark:bg-cyan-500 rounded-xl text-white text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold mb-3">Ready to order?</h2>
        <p className="mb-4">Explore restaurants and place your first order today.</p>
        <Link
          to="/restaurants"
          className="bg-white text-cyan-500 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Browse Restaurants
        </Link>
      </motion.div>
    </section>
  );
}
