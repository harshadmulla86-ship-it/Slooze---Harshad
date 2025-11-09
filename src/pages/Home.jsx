import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Rocket, Shield, Sun, Moon } from "lucide-react";
import { useState } from "react";

const stats = [
  { label: "Happy Clients", value: "500+" },
  { label: "Deliveries Completed", value: "1200+" },
  { label: "Cities Covered", value: "75+" },
  { label: "Uptime Percentage", value: "99%" },
];

const Home = () => {
  const [darkMode, setDarkMode] = useState(true);
  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"} transition-all duration-500`}>
      {/* Navbar */}
      <header className="flex justify-between items-center p-6 shadow-lg bg-opacity-60 backdrop-blur-lg">
        <h1 className="text-2xl font-bold text-cyan-400">Slooze</h1>
        <nav className="space-x-6 hidden md:flex">
          <a href="#about" className="hover:text-cyan-400">About</a>
          <a href="#features" className="hover:text-cyan-400">Features</a>
          <a href="#contact" className="hover:text-cyan-400">Contact</a>
        </nav>
        <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full bg-cyan-500 text-white">
          {darkMode ? <Sun /> : <Moon />}
        </button>
      </header>

      {/* Hero Section */}
      <section className="text-center py-20 px-6">
        <motion.h2
          className="text-4xl md:text-6xl font-extrabold mb-6"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Simplify Your Supply Chain Operations
        </motion.h2>
        <p className="text-lg md:text-xl mb-8 text-gray-400 max-w-2xl mx-auto">
          Empower your business with AI-driven insights and streamline operations like never before with Slooze’s next-gen platform.
        </p>
        <div className="space-x-4">
          <button className="px-6 py-3 bg-cyan-500 rounded-lg hover:bg-cyan-600 transition-all">Request Demo</button>
          <button className="px-6 py-3 border border-cyan-400 rounded-lg hover:bg-cyan-400 hover:text-white transition-all">
            Learn More
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="grid md:grid-cols-3 gap-8 px-10 py-16 text-center">
        {[
          { icon: <Sparkles className="w-10 h-10 mx-auto text-cyan-400" />, title: "AI-Powered Insights", desc: "Leverage intelligence to optimize workflows." },
          { icon: <Rocket className="w-10 h-10 mx-auto text-cyan-400" />, title: "Performance-Driven", desc: "Streamline your operations with real-time updates." },
          { icon: <Shield className="w-10 h-10 mx-auto text-cyan-400" />, title: "Enterprise Security", desc: "Your data protected with advanced encryption." },
        ].map((f, i) => (
          <motion.div
            key={i}
            className="p-6 rounded-2xl shadow-lg bg-gray-800 hover:bg-gray-700 transition-all"
            whileHover={{ scale: 1.05 }}
          >
            {f.icon}
            <h3 className="text-xl font-semibold mt-4 mb-2">{f.title}</h3>
            <p className="text-gray-400">{f.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-16 text-center">
        <h3 className="text-3xl font-bold mb-10">Our Impact</h3>
        <div className="grid md:grid-cols-4 gap-8 px-8">
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.2 }}>
              <p className="text-4xl font-extrabold">{s.value}</p>
              <p className="text-gray-200">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center border-t border-gray-700">
        <p>© 2025 Slooze. All rights reserved.</p>
        <a href="#contact" className="text-cyan-400 hover:underline">Contact Us</a>
      </footer>
    </div>
  );
};

export default Home;
