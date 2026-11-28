import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const DEMO_CREDENTIALS = {
  DOCTOR: {
    email: 'doctor@healthforecast.ai',
    password: 'Doctor@123',
    name: 'Dr. Sarah Chen, MD',
    role: 'DOCTOR',
    dept: 'Cardiology & Endocrinology',
    badge: 'Clinical Lead'
  },
  HOSPITAL_ADMIN: {
    email: 'admin@hospital.org',
    password: 'Admin@123',
    name: 'Marcus Vance, MHA',
    role: 'HOSPITAL_ADMIN',
    dept: 'Executive Administration',
    badge: 'COO / Hospital Admin'
  },
  RESEARCHER: {
    email: 'researcher@healthforecast.ai',
    password: 'Research@123',
    name: 'Dr. Elena Rostova, PhD',
    role: 'RESEARCHER',
    dept: 'Epidemiology & Biostatistics',
    badge: 'Clinical Researcher'
  },
  SYSTEM_ADMIN: {
    email: 'sysadmin@healthforecast.ai',
    password: 'Sysadmin@123',
    name: 'Alex Rivera',
    role: 'SYSTEM_ADMIN',
    dept: 'Healthcare IT & AI Governance',
    badge: 'Platform Administrator'
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('hf_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('hf_user');
    if (savedUser && token) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('hf_user');
      }
    }
    setLoading(false);
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await authAPI.login(email, password);
      const { access_token, user: loggedUser } = res.data;
      localStorage.setItem('hf_token', access_token);
      localStorage.setItem('hf_user', JSON.stringify(loggedUser));
      setToken(access_token);
      setUser(loggedUser);
      return { success: true, user: loggedUser };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Authentication failed. Please check credentials.'
      };
    }
  };

  const demoLogin = async (roleKey) => {
    const creds = DEMO_CREDENTIALS[roleKey];
    if (creds) {
      return await login(creds.email, creds.password);
    }
  };

  const logout = () => {
    localStorage.removeItem('hf_token');
    localStorage.removeItem('hf_user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        loading,
        login,
        demoLogin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
