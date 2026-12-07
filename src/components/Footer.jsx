import { Link } from 'react-router-dom';
import { Orbit } from 'lucide-react';

/**
 * Site Footer Component
 * Demonstrates semantic HTML5 <footer>, multi-column CSS Grid responsive layout, and React Router Link components.
 */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <Link to="/" className="brand-logo">
              <Orbit size={24} style={{ color: 'var(--accent-cyan)' }} />
              <span>Space Explorer</span>
            </Link>
            <p>
              An interactive astronomical odyssey revealing the wonders of our solar system, constellation maps, live ISS telemetry, and deep-space missions.
            </p>
          </div>

          <div className="footer-column">
            <h4>Exploration</h4>
            <ul className="footer-links">
              <li><Link to="/planets">Solar System Explorer</Link></li>
              <li><Link to="/iss">ISS Live Tracker</Link></li>
              <li><Link to="/apod">NASA APOD</Link></li>
              <li><Link to="/constellations">Constellation Guide</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Features & Logs</h4>
            <ul className="footer-links">
              <li><Link to="/dashboard">Mission Dashboard</Link></li>
              <li><Link to="/mission-log">Observation Journal</Link></li>
              <li><Link to="/quiz">Space Quiz</Link></li>
              <li><Link to="/favorites">Saved Favorites</Link></li>
              <li><Link to="/about">About Platform</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Technology</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
              <strong>Built with:</strong> React 19 + Vite
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
              <strong>Testing:</strong> Jest + React Testing Library
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <strong>Course:</strong> FEE-II (Topics 1–90)
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Celestial Odyssey — Space Explorer. All celestial rights reserved.</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span>Crafted for FEE-II Practical Examinations & Viva</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
