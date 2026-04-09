import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would call an API
    if (username && password) {
      login(username, password);
      navigate(-1); // Go back to previous page (Hotel Detail)
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
      <form onSubmit={handleSubmit} className="glass" style={{ padding: '40px', borderRadius: 'var(--radius)', width: '100%', maxWidth: '400px', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '10px' }}>Welcome Back</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Login to manage your premium stays.</p>
        
        <div style={{ marginBottom: '20px', textAlign: 'left' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, display: 'block', marginBottom: '8px' }}>Username</label>
          <input 
            type="text" 
            placeholder="prajwal" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #ddd' }} 
            required
          />
        </div>

        <div style={{ marginBottom: '30px', textAlign: 'left' }}>
          <label style={{ fontSize: '14px', fontWeight: 600, display: 'block', marginBottom: '8px' }}>Password</label>
          <input 
            type="password" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #ddd' }} 
            required
          />
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%' }}>Login</button>
        
        <p style={{ marginTop: '20px', fontSize: '14px', color: 'var(--text-muted)' }}>
          Don't have an account? <span style={{ color: 'var(--primary)', fontWeight: 700, cursor: 'pointer' }}>Register</span>
        </p>
      </form>
    </div>
  );
}

export default Login;
