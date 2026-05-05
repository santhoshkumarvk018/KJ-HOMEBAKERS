import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  axios.defaults.withCredentials = true;
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${apiUrl}/auth/me`);
        setUser(res.data);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [apiUrl]);

  const login = async (email, password) => {
    const res = await axios.post(`${apiUrl}/auth/login`, { email, password });
    setUser(res.data);
    return res.data;
  };

  const register = async (name, email, password) => {
    const res = await axios.post(`${apiUrl}/auth/register`, { name, email, password });
    setUser(res.data);
    return res.data;
  };

  const googleLogin = async (credential) => {
    const res = await axios.post(`${apiUrl}/auth/google`, { credential });
    setUser(res.data);
    return res.data;
  };

  const logout = async () => {
    await axios.post(`${apiUrl}/auth/logout`);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, googleLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
