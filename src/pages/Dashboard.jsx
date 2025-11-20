import { authAPI } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const user = authAPI.getCurrentUser();

  return (
    <div className="app-container">
      <div className="dashboard">
        <h1>Welcome to Dashboard</h1>
        {user && (
          <p>Hello, {user.email}!</p>
        )}
        <p>You are successfully authenticated!</p>
        <button onClick={authAPI.signOut} className="sign-out-button">
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Dashboard;

