// src/pages/AdminDashboard.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import LogoutButton from './../components/LogoutButton';

function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const accessToken = localStorage.getItem('access');
    if (!accessToken) {
      // Redirect to login/home if user not logged in
      navigate('/');
    } else {
      fetchUserData(accessToken);
    }
  }, [navigate]);

  const fetchUserData = async (token) => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/auth/view-accounts/', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUser(response.data);
    } catch (error) {
      console.error('Failed to fetch user info:', error.response?.data || error.message);

      // Token expired or invalid
      localStorage.removeItem('access');
      localStorage.removeItem('refresh');
      navigate('/');
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Welcome Admin!</h1>

      {user ? (
        <div
          style={{
            marginTop: '20px',
            padding: '20px',
            border: '1px solid #ccc',
            borderRadius: '10px',
            display: 'inline-block',
            textAlign: 'left',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          }}
        >
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
        </div>
      ) : (
        <p>Loading admin details...</p>
      )}

      <div style={{ marginTop: '30px' }}>
        <LogoutButton />
      </div>
    </div>
  );
}

export default AdminDashboard;
