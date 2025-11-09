import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 text-center">
      <h2 className="text-cyan-500 text-2xl font-bold mb-4">Slooze</h2>
      <p className="mb-6">© {new Date().getFullYear()} Slooze. All rights reserved.</p>
      <div className="flex justify-center gap-6">
        <a href="https://github.com/harshadmulla86-ship-it/Slooze---Harshad" target="_blank" rel="noreferrer">
          <Github />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer">
          <Linkedin />
        </a>
        <a href="mailto:contact@slooze.ai">
          <Mail />
        </a>
      </div>
    </footer>
  );
}
