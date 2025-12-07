import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Login.css';

const AdminLogin = () => {
  const [formData, setFormData] = useState({ 
    username: '', 
    password: '',
    securityCode: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      // Get credentials from environment variables
      const validUsername = process.env.REACT_APP_ADMIN_USERNAME || 'admin';
      const validPassword = process.env.REACT_APP_ADMIN_PASSWORD || 'Admin@2024!';
      const validSecurityCode = process.env.REACT_APP_ADMIN_SECURITY_CODE || '123456';

      // Enhanced security validation
      // In production, this should be a secure API call
      if (
        formData.username === validUsername && 
        formData.password === validPassword &&
        formData.securityCode === validSecurityCode
      ) {
        const adminUser = {
          id: 1,
          name: 'Administrator',
          username: formData.username,
          role: 'admin',
          permissions: ['all']
        };
        login(adminUser, 'secure-admin-token-' + Date.now());
        navigate('/admin');
      } else {
        setError('Invalid credentials. Access denied.');
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-container">
        <div className="admin-login-header">
          <div className="lock-icon">🔒</div>
          <h1>Admin Access</h1>
          <p>Authorized Personnel Only</p>
        </div>

        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter admin username"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              required
              autoComplete="username"
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              autoComplete="current-password"
            />
          </div>

          <div className="form-group">
            <label>Security Code</label>
            <input
              type="text"
              placeholder="Enter 6-digit code"
              value={formData.securityCode}
              onChange={(e) => setFormData({ ...formData, securityCode: e.target.value })}
              required
              maxLength="6"
            />
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary btn-login"
            disabled={loading}
          >
            {loading ? 'Authenticating...' : 'Secure Login'}
          </button>
        </form>

        <div className="login-footer">
          <p>🔐 Encrypted Connection</p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
