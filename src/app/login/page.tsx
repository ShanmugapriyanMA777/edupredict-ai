'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isDemo = searchParams.get('demo') === 'true';
  
  const [formData, setFormData] = useState({
    email: isDemo ? 'demo@edupredict.ai' : '',
    password: isDemo ? 'demo123' : '',
    remember: false,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isDemo) {
      setFormData({
        email: 'demo@edupredict.ai',
        password: 'demo123',
        remember: false,
      });
    }
  }, [isDemo]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      // Store token
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      // Redirect based on role
      if (data.user.role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <Link href="/" className="logo" style={{ textDecoration: 'none', justifyContent: 'center', display: 'flex', marginBottom: '20px' }}>
            <span className="logo-icon">🎓</span>
            <span className="logo-text">EduPredict AI</span>
          </Link>
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Sign in to your account to continue</p>
        </div>

        {isDemo && (
          <div className="alert alert-info">
            <strong>Demo Mode:</strong> Using demo credentials (demo@edupredict.ai / demo123)
          </div>
        )}

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              className="auth-input"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="auth-input"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="checkbox-group">
            <input
              type="checkbox"
              id="remember"
              name="remember"
              checked={formData.remember}
              onChange={handleChange}
            />
            <label htmlFor="remember">Remember me</label>
          </div>

          <button type="submit" className="btn-auth" disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account? <Link href="/register">Sign up</Link>
          </p>
          <p style={{ marginTop: '10px' }}>
            <Link href="/forgot-password">Forgot password?</Link>
          </p>
        </div>

        <div style={{ marginTop: '30px', padding: '20px', background: '#F1F5F9', borderRadius: '12px', textAlign: 'center' }}>
          <p style={{ fontSize: '14px', color: '#64748B', marginBottom: '10px' }}>
            <strong>Demo Credentials:</strong>
          </p>
          <p style={{ fontSize: '14px', color: '#64748B' }}>
            Student: demo@edupredict.ai / demo123<br />
            Admin: admin@edupredict.ai / admin123
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="auth-page">
        <div className="auth-container">
          <div className="spinner"></div>
        </div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
