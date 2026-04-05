import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import axios from 'axios';

const API = process.env.REACT_APP_API_URL;
axios.defaults.withCredentials = true;

export default function ProtectedRoute({ children }) {
  const [isAuth, setIsAuth] = useState(null); // null یعنی در حال بررسی

  useEffect(() => {
   axios.get(`${API}/api/check-auth`)
      .then(res => setIsAuth(res.data.authenticated))
      .catch(() => setIsAuth(false));
  }, []);

  if (isAuth === null) return <p>Checking authentication...</p>;
  if (!isAuth) return <Navigate to="/login" />;

  return children;
}
