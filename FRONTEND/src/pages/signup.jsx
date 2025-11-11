import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup(name, email, password);
      navigate("/home");
    } catch {
      alert("Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 to-indigo-200 dark:from-gray-900 dark:to-gray-800">
      <div className="bg-white dark:bg-gray-800 p-10 rounded-2xl shadow-2xl w-96 text-center">
        <h2 className="text-3xl font-bold mb-6 text-indigo-600 dark:text-indigo-400">Join AuraCanvas</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <input type="text" placeholder="Name" className="w-full p-3 rounded-lg border" onChange={(e) => setName(e.target.value)} />
          <input type="email" placeholder="Email" className="w-full p-3 rounded-lg border" onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Password" className="w-full p-3 rounded-lg border" onChange={(e) => setPassword(e.target.value)} />
          <button className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-500">
            Sign Up
          </button>
        </form>
        <p className="mt-4 text-gray-600 dark:text-gray-300">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 dark:text-indigo-400 font-semibold">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
