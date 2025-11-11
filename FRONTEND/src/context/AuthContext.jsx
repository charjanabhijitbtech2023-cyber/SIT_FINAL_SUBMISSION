import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const signup = async (name, email, password) => {
    const res = await api.post("/api/auth/signup", { name, email, password });
    setUser(res.data);
    localStorage.setItem("user", JSON.stringify(res.data));
    return res.data;
  };

  const login = async (email, password, displayName) => {
    const res = await api.post("/api/auth/login", { email, password });
    const payload = {
      ...res.data,
      name: displayName?.trim() ? displayName.trim() : res.data.name,
    };
    setUser(payload);
    localStorage.setItem("user", JSON.stringify(payload));
    return payload;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
