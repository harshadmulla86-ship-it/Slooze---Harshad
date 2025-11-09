import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-4 pt-8 pb-12">
      <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
      <p className="text-gray-400 mb-8">
        Have feedback or issues? Reach out and we’ll get back quickly.
      </p>
      <form className="max-w-md mx-auto grid gap-4">
        <input
          type="text"
          placeholder="Your name"
          className="p-3 rounded-lg bg-white/5 border border-white/10 focus:border-cyan-400 outline-none"
        />
        <input
          type="email"
          placeholder="Your email"
          className="p-3 rounded-lg bg-white/5 border border-white/10 focus:border-cyan-400 outline-none"
        />
        <textarea
          rows="4"
          placeholder="Your message"
          className="p-3 rounded-lg bg-white/5 border border-white/10 focus:border-cyan-400 outline-none"
        ></textarea>
        <button className="px-6 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-400 transition">
          Send Message
        </button>
      </form>
    </section>
  );
}
