import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';
const API = process.env.REACT_APP_API_URL;
axios.defaults.withCredentials = true;

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API}/api/login`, { username, password })
      if (res.data.success) {
        onLogin(); // اعلام موفقیت به App
        navigate('/admin');
      }
    } catch {
      setError('❌ نام کاربری یا رمز اشتباه است');
    }
  };

  return (
  <div className="login-container">
    <h2 className="login-title">ورود ادمین</h2>
    <form onSubmit={handleLogin} className="login-form">
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="نام کاربری"
        className="login-input"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="رمز عبور"
        className="login-input"
      />
      <button type="submit" className="login-button">ورود</button>
      {error && <p className="login-error">{error}</p>}
    </form>
  </div>
  );
}
