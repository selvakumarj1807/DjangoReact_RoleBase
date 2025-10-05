import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/login/`, {
        username,
        password,
      });

      const { access, refresh } = response.data;
      localStorage.setItem('access', access);
      localStorage.setItem('refresh', refresh);

      const userRes = await axios.get(`${process.env.REACT_APP_API_URL}/view-accounts/`, {
        headers: { Authorization: `Bearer ${access}` },
      });

      const role = userRes.data.role;
      if (role === 'admin') navigate('/admin');
      else if (role === 'customer') navigate('/customer');
      else alert('Unknown role');
    } catch (error) {
      console.error('Login failed:', error);
      alert('Invalid username or password');
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.formBox}>
        <h3 style={styles.title}>Login</h3>
        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={styles.input}
            required
          />
          <button type="submit" style={styles.button}>Login</button>
        </form>

        <p style={styles.registerText}>
          Don’t have an account?{' '}
          <span
            onClick={() => navigate('/register')}
            style={styles.registerLink}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#f0f2f5',
    padding: '20px',
  },
  formBox: {
    width: '100%',
    maxWidth: '400px',
    backgroundColor: '#fff',
    padding: '40px 30px',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    boxSizing: 'border-box',
  },
  title: {
    textAlign: 'center',
    marginBottom: '30px',
    color: '#333',
    fontSize: '26px',
    fontWeight: '600',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  input: {
    width: '80%',
    padding: '14px 15px',
    marginBottom: '20px',
    fontSize: '16px',
    border: '1px solid #ccc',
    borderRadius: '8px',
    outline: 'none',
    transition: 'all 0.3s ease',
  },
  button: {
    width: '50%',
    padding: '14px',
    backgroundColor: '#007bff',
    color: '#fff',
    fontSize: '16px',
    fontWeight: '600',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: '0 auto',
  },
  registerText: {
    textAlign: 'center',
    marginTop: '20px',
    fontSize: '14px',
    color: '#555',
  },
  registerLink: {
    color: '#007bff',
    cursor: 'pointer',
    textDecoration: 'underline',
  },

  // Responsive breakpoints using media queries
  '@media(maxWidth: 480px)': {
    formBox: {
      padding: '30px 20px',
    },
    title: {
      fontSize: '22px',
    },
    input: {
      padding: '12px 10px',
    },
    button: {
      padding: '12px',
    },
  },
};

export default Login;
