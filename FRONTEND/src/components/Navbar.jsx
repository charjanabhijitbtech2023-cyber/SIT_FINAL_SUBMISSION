import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) {
      return storedTheme === "dark";
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const navLinks = [
    { label: "Home", path: "/home" },
    { label: "Singers", path: "/artists" },
    { label: "Moods", path: "/moods" },
    { label: "Discover", path: "/discover" },
  ];

  return (
    <nav className="fixed inset-x-0 top-0 z-40 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/home" className="flex items-center gap-3 text-white">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/80 text-xl font-bold shadow-lg shadow-emerald-500/40">
            🎧
          </span>
          <div className="leading-tight">
            <p className="text-sm uppercase tracking-[0.35em] text-white/60">RaagaStream</p>
            <h1 className="text-lg font-semibold text-white">Sonic Discovery Hub</h1>
          </div>
        </Link>

        <div className="hidden items-center gap-6 text-sm font-medium text-white/70 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`transition hover:text-white ${
                location.pathname === link.path ? "text-emerald-300" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-lg text-white hover:border-emerald-400 hover:text-emerald-300 transition"
            aria-label="Toggle theme"
          >
            {darkMode ? "🌞" : "🌙"}
          </button>
          {user ? (
            <div className="flex items-center gap-3">
              <div className="hidden text-right md:block">
                <p className="text-xs uppercase tracking-widest text-white/50">Logged in as</p>
                <p className="text-sm font-semibold text-white">{user.name}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 text-base font-semibold text-white">
                {user.name?.charAt(0)?.toUpperCase() ?? "R"}
              </div>
              <button
                onClick={logout}
                className="hidden rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-emerald-500/70 md:inline-flex"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
