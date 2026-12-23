
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiRequest, setToken } from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setAuthToken] = useState(null);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    const expire = () => {
      setAuthToken(null);
      setUser(null);
    };

    window.addEventListener("auth-expired", expire);
    return () => window.removeEventListener("auth-expired", expire);
  }, []);

  async function login(email, password) {
    const data = await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });

    setToken(data.token);
    setAuthToken(data.token);
    setUser(data.user);
  }

  async function signup(name, email, password) {
    const data = await apiRequest("/auth/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, password })
    });

    setToken(data.token);
    setAuthToken(data.token);
    setUser(data.user);
  }

  function logout() {
    setToken(null);
    setAuthToken(null);
    setUser(null);
  }

  const value = useMemo(
    () => ({ user, token, checking, login, signup, logout }),
    [user, token, checking]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);

  if (!value) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return value;
}
