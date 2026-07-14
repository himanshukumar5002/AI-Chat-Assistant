import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Chat from './components/Chat';

function App() {
  const [user, setUser] = useState(null);
  const [route, setRoute] = useState('login'); // 'login' | 'register' | 'chat'
  const [loading, setLoading] = useState(true);

  // Check auth status on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/auth/me');
        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
          setRoute('chat');
        } else {
          setUser(null);
          setRoute('login');
        }
      } catch (err) {
        console.error('Auth verification failed', err);
        setRoute('login');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setRoute('chat');
  };

  const handleRegisterSuccess = (userData) => {
    setUser(userData);
    setRoute('chat');
  };

  const handleLogout = () => {
    setUser(null);
    setRoute('login');
  };

  if (loading) {
    return (
      <div style={{
        height: '100vh',
        display: 'grid',
        placeItems: 'center',
        backgroundColor: '#0a0a0a',
        color: '#fafafa',
        fontFamily: 'sans-serif'
      }}>
        <div>Loading session...</div>
      </div>
    );
  }

  if (route === 'login') {
    return (
      <Login
        onLoginSuccess={handleLoginSuccess}
        navigateToRegister={() => setRoute('register')}
      />
    );
  }

  if (route === 'register') {
    return (
      <Register
        onRegisterSuccess={handleRegisterSuccess}
        navigateToLogin={() => setRoute('login')}
      />
    );
  }

  if (route === 'chat') {
    return (
      <Chat
        user={user}
        onLogout={handleLogout}
      />
    );
  }

  return null;
}

export default App;
