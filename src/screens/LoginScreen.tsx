import React, { useState } from 'react';
import { User, Mail, Lock, Eye, EyeOff, Shield } from 'lucide-react';
import { SmartLogo } from '../components/SmartLogo';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess();
  };

  return (
    <div style={{ padding: '32px 24px', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', backgroundColor: '#ffffff' }}>
      {/* Top Logo Section */}
      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'center' }}>
        <SmartLogo />
      </div>

      {/* Main Login Form Container */}
      <div style={{ marginTop: '24px' }}>
        {/* User Login Subtitle Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', marginBottom: '20px', fontSize: '0.9rem', fontWeight: 600 }}>
          <User size={16} color="#64748b" />
          <span>User Login</span>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Email / Username Input */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Mail size={18} color="#94a3b8" style={{ position: 'absolute', left: '14px' }} />
            <input
              type="text"
              placeholder="Email / Username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 14px 12px 42px',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                backgroundColor: '#f8fafc',
                fontSize: '0.9rem',
                outline: 'none',
                color: '#0f172a',
              }}
            />
          </div>

          {/* Password Input */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Lock size={18} color="#94a3b8" style={{ position: 'absolute', left: '14px' }} />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 42px 12px 42px',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                backgroundColor: '#f8fafc',
                fontSize: '0.9rem',
                outline: 'none',
                color: '#0f172a',
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{ position: 'absolute', right: '14px', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', padding: 0 }}
            >
              {showPassword ? <EyeOff size={18} color="#94a3b8" /> : <Eye size={18} color="#94a3b8" />}
            </button>
          </div>

          {/* Forgot Password Link */}
          <div style={{ textAlign: 'right', marginTop: '-4px' }}>
            <a
              href="#forgot"
              onClick={(e) => e.preventDefault()}
              style={{ color: '#3b82f6', fontSize: '0.8rem', fontWeight: 600, textDecoration: 'none' }}
            >
              Forgot Password?
            </a>
          </div>

          {/* Green Login Button */}
          <button type="submit" className="btn-green" style={{ marginTop: '8px', padding: '14px' }}>
            Login
          </button>
        </form>

        {/* 'or' Divider */}
        <div style={{ display: 'flex', alignItems: 'center', margin: '20px 0', color: '#94a3b8', fontSize: '0.8rem' }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: '#e2e8f0' }}></div>
          <span style={{ padding: '0 12px' }}>or</span>
          <div style={{ flex: 1, height: '1px', backgroundColor: '#e2e8f0' }}></div>
        </div>

        {/* Admin Login Button */}
        <button type="button" className="btn-outline" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <Shield size={18} color="#475569" />
          <span>Admin Login</span>
        </button>
      </div>

      <div style={{ height: '20px' }}></div>
    </div>
  );
};
