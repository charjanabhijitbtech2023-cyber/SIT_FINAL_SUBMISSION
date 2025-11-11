import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password, name);
      navigate("/home");
    } catch {
      setError("Invalid credentials, please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-60 bg-[url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-emerald-900/40"></div>
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center min-h-screen px-6 py-12">
        <div className="max-w-md w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-10 space-y-8">
          <div className="space-y-2 text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-emerald-300">Sign in to continue</p>
            <h2 className="text-4xl font-semibold leading-snug">
              Welcome back to <span className="text-emerald-400 font-bold">RaagaStream</span>
            </h2>
            <p className="text-white/60 text-sm">
              Enter your credentials to unlock personalised singer and mood-based recommendations.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="text-left space-y-2">
              <label className="text-sm font-medium text-white/80">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="E.g. Ishika Patel"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/50 placeholder-white/40 transition"
                required
              />
            </div>
            <div className="text-left space-y-2">
              <label className="text-sm font-medium text-white/80">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/50 placeholder-white/40 transition"
                required
              />
            </div>
            <div className="text-left space-y-2">
              <label className="text-sm font-medium text-white/80">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/50 placeholder-white/40 transition"
                required
              />
            </div>
            {error && (
              <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/30 rounded-lg px-3 py-2">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-semibold shadow-lg shadow-emerald-500/20 transition"
            >
              Log In
            </button>
          </form>
          <p className="text-center text-sm text-white/60">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-emerald-300 font-semibold hover:text-emerald-200">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
