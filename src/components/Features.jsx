import React from "react";
import { Sparkles, Rocket, Shield } from "lucide-react";

const features = [
  {
    icon: <Sparkles className="w-10 h-10 text-cyan-400" />,
    title: "AI-Powered Insights",
    desc: "Get smart food recommendations tailored to your taste.",
  },
  {
    icon: <Rocket className="w-10 h-10 text-cyan-400" />,
    title: "Lightning Fast Delivery",
    desc: "Enjoy your meals delivered faster than ever.",
  },
  {
    icon: <Shield className="w-10 h-10 text-cyan-400" />,
    title: "Secure Payments",
    desc: "Your data and payments are fully protected with SSL.",
  },
];

const Features = () => (
  <section className="py-20 bg-gray-50 dark:bg-gray-900">
    <div className="max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-12">Why Choose Slooze?</h2>
      <div className="grid md:grid-cols-3 gap-10 px-8">
        {features.map((f, i) => (
          <div key={i} className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition">
            <div className="mb-4 flex justify-center">{f.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray-600 dark:text-gray-300">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
