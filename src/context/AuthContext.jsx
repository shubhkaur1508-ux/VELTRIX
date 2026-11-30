import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("veltrixUser")) || null; }
    catch { return null; }
  });

  const login = (email) => {
    const userData = { name: email.split("@")[0], email };
    localStorage.setItem("veltrixUser", JSON.stringify(userData));
    setUser(userData);
  };

  const signup = (name, email) => {
    const userData = { name, email };
    localStorage.setItem("veltrixUser", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("veltrixUser");
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, signup, logout }}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
