import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { authAPI } from '../services/api';
import './Home.css';

/**
 * Home Component
 * Shows authentication form for unauthenticated users
 * Redirects authenticated users to dashboard
 */
const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect authenticated users to dashboard
    if (authAPI.isAuthenticated()) {
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);

  // If authenticated, don't render anything (will redirect)
  if (authAPI.isAuthenticated()) {
    return null;
  }

  return (
    <div className="home-container">
      <AuthForm />
    </div>
  );
};

export default Home;

