import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const NavBar = ({ title, toggleTheme, isDarkMode }) => {
  const location = useLocation(); // To highlight the active link

  return (
    <header>
      <div className="container-inner">
        <div className="logo-area">
          <img 
            src="https://i.pinimg.com/736x/a5/41/b0/a541b058230b72148b835295a0cda0b8.jpg" 
            alt="Lego Spider-Man" 
            className="logo-image" 
          />
          {/* Link logo to Home */}
          <Link to="/" style={{ textDecoration: 'none' }}>
             <h1 id="site-logo">{title}</h1>
          </Link>
        </div>
        
        <nav>
          <ul>
            <li>
                <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
                    Home
                </Link>
            </li>
            <li>
                <Link to="/idea" className={location.pathname === '/idea' ? 'active' : ''}>
                    Idea
                </Link>
            </li>
            <li>
                <Link to="/team" className={location.pathname === '/team' ? 'active' : ''}>
                    Team
                </Link>
            </li>
            <li>
                <Link to="/logs" className={location.pathname === '/logs' ? 'active' : ''}>
                    Dev Logs
                </Link>
            </li>
          </ul>
        </nav>

        <button id="theme-toggle" onClick={toggleTheme}>
          {isDarkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
};

export default NavBar;