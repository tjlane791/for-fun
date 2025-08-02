import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      <div className="home-card">
        <div className="welcome-icon">🎉</div>
        <h1 className="home-title">Welcome to Your Dashboard</h1>
        <p className="home-subtitle">
          You have successfully logged in! This is your beautiful home page.
        </p>
        <div>
          <Link to="/login" className="home-button">
            Logout
          </Link>
          <button className="home-button">
            Explore More
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home; 