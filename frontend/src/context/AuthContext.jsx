import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('access_token');
      if (token) {
        try {
          const res = await axios.get('http://localhost:8000/api/accounts/profile/', {
            headers: { Authorization: `Bearer ${token}` }
          });
          setUser(res.data);
        } catch (err) {
          console.error("Token invalid or expired", err);
          logout();
        }
      }
      setLoading(false);
    };
    fetchUser();
  }, []);

  const register = async (username, email, password) => {
    try {
      await axios.post('http://localhost:8000/api/accounts/register/', { username, email, password });
      // Use the existing login function to auto-login after successful registration
      return await login(username, password);
    } catch (err) {
      console.error("Registration failed", err);
      // Try to extract useful error message from response
      const message = err.response?.data?.username?.[0] || err.response?.data?.email?.[0] || err.response?.data?.detail || "Registration failed. Username may already exist.";
      return { success: false, message };
    }
  };

  const login = async (username, password) => {
    try {
      const res = await axios.post('http://localhost:8000/api/accounts/login/', { username, password });
      localStorage.setItem('access_token', res.data.access);
      localStorage.setItem('username', username);
      
      // Fetch full profile to get admin status
      const userRes = await axios.get('http://localhost:8000/api/accounts/profile/', {
        headers: { Authorization: `Bearer ${res.data.access}` }
      });
      setUser(userRes.data);
      
      return { success: true };
    } catch (err) {
      console.error("Login failed", err);
      return { success: false, message: "Invalid credentials" };
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('username');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
