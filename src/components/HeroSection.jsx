import React from "react";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="bg-gradient-to-r from-cyan-500 to-blue-600 dark:from-cyan-700 dark:to-blue-800 text-white py-24 px-6 text-center"
    >
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-6xl font-extrabold mb-4"
      >
        Simplify Your Supply Chain Operations
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-lg max-w-3xl mx-auto mb-8 text-gray-100"
      >
        Empower your business with AI-driven insights and streamline operations
        like never before with Slooze’s next-generation platform.
      </motion.p>

      <div className="space-x-4">
        <button className="bg-white text-cyan-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition">
          Request an Invite
        </button>
        <button className="bg-transparent border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-cyan-600 transition">
          Learn More
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
