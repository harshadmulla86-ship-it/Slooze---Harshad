import React from "react";
import { motion } from "framer-motion";

const Hero = () => (
  <section className="flex flex-col items-center justify-center text-center py-24 px-4">
    <motion.h1
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text"
    >
      Order Smart. Eat Fresh. Feel Slooze.
    </motion.h1>
    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mb-8">
      Discover the best local restaurants, place your order, and enjoy instant AI-powered food recommendations.
    </p>
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="bg-cyan-500 text-white px-8 py-3 rounded-xl text-lg shadow-lg hover:bg-cyan-600"
    >
      Explore Restaurants
    </motion.button>
  </section>
);

export default Hero;
