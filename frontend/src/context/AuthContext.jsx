import { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiCallPost } from '../utils';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => {
    return localStorage.getItem('token') || null; // initialises token
  });

  // Now storing user email to display on navbar
  const [userEmail, setUserEmail] = useState(() => {
    return localStorage.getItem('userEmail') || null;
  });
  const [error, setError] = useState('');

  const navigate = useNavigate();

  // update localStorage whenever token state changes
  useEffect(() => {
    console.log('Token updated:', token);
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  useEffect(() => {
    console.log('Email updated: ', userEmail);
    if (userEmail) {
      localStorage.setItem('userEmail', userEmail);
    } else {
      localStorage.removeItem('userEmail');
    }
  }, [userEmail]);

  const login = async (email, password) => {
    try {
      const data = await apiCallPost(null, 'user/auth/login', { email, password });

      console.log('Login successful:', data.token);
      setToken(data.token); // now uses context
      setUserEmail(email);
      navigate('/listings'); // navigate directly to landing page (all listings)
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    }
  };

  const register = async (email, password, name) => {
    try {
      const data = await apiCallPost(null, 'user/auth/register', { email, password, name });
      console.log('Registration successful:', data.token);
      setToken(data.token);
      setUserEmail(email);
      navigate('/my-listings'); // navigate to new user's listings (empty)
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    setToken(null);
    setUserEmail(null);
  };

  return (
    <AuthContext.Provider value={{ token, setToken, userEmail, setUserEmail, register, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  );
};
