// src/components/LogoutButton.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const accessToken = localStorage.getItem('access');
    const refreshToken = localStorage.getItem('refresh');

    try {
      if (refreshToken && accessToken) {
        // Proper API call with Authorization header
        await axios.post(
          'http://127.0.0.1:8000/auth/logout/',
          { refresh: refreshToken },
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
            },
          }
        );
      }

      // Clear tokens and user info from localStorage
      localStorage.removeItem('access');
      localStorage.removeItem('refresh');
      localStorage.removeItem('user');

      // Redirect to login/home
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error.response?.data || error.message);

      // Even if API fails, clear tokens to ensure logout locally
      localStorage.removeItem('access');
      localStorage.removeItem('refresh');
      localStorage.removeItem('user');
      navigate('/');
    }
  };

  // Styling
  const buttonStyle = {
    padding: '10px 20px',
    backgroundColor: '#e53935',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '15px',
    width: '100%',
    maxWidth: '200px',
    transition: 'background-color 0.3s ease',
  };

  const responsiveWrapper = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: '0 auto',
  };

  return (
    <div style={responsiveWrapper}>
      <button
        onClick={handleLogout}
        style={buttonStyle}
        onMouseOver={(e) => (e.target.style.backgroundColor = '#d32f2f')}
        onMouseOut={(e) => (e.target.style.backgroundColor = '#e53935')}
      >
        Logout
      </button>
    </div>
  );
}

export default LogoutButton;
