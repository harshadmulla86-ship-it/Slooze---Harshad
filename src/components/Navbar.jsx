import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Sun, Moon, Menu, X } from "lucide-react";

export default function Navbar({ dark, setDark }) {
  const [open, setOpen] = useState(false);
  const navItems = [
    { to: "/", label: "Home" },
    { to: "/restaurants", label: "Restaurants" },
    { to: "/orders", label: "Orders" },
    { to: "/contact", label: "Contact" },
  ];

  const active = "relative after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-cyan-400 text-cyan-400";
  const inactive = "text-gray-700 dark:text-gray-300 hover:text-cyan-400 transition-colors duration-200";

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-[rgba(15,23,42,0.6)] dark:bg-[rgba(15,23,42,0.85)] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 flex items-center justify-center bg-cyan-500 text-white font-bold rounded-lg">S</div>
          <h1 className="font-bold text-lg tracking-wide">Slooze</h1>
        </Link>

        <nav className="hidden md:flex gap-8 items-center">
          {navItems.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === "/"} className={({ isActive }) => `pb-1 text-sm font-medium ${isActive ? active : inactive}`}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button onClick={() => setDark(s => !s)} className="p-2 rounded-full hover:bg-white/10 transition">
            {dark ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-sky-400" />}
          </button>

          <button onClick={() => setOpen(o => !o)} className="md:hidden p-2 rounded-lg hover:bg-white/10 transition">
            {open ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5 text-cyan-400" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-[rgba(15,23,42,0.98)] text-gray-200 border-t border-white/10 animate-slideDown origin-top">
          {navItems.map((n) => (
            <NavLink key={n.to} to={n.to} onClick={() => setOpen(false)} className={({ isActive }) => `block px-6 py-3 text-sm ${isActive ? "text-cyan-400 bg-white/5" : "hover:text-cyan-300"}`}>
              {n.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
