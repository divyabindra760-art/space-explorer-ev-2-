import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Orbit, Bookmark, Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useFavorites } from '../context/FavoritesContext';

/**
 * Main Application Navigation Bar Component
 * Demonstrates:
 * - Perfectly balanced 3-column layout (Brand / Center Nav / Actions)
 * - Active route indicators with smooth transitions
 * - Responsive mobile drawer with automatic close on route changes
 * - Real-time favorites badge synchronization via Context API
 */
export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { favoritesCount } = useFavorites();
  const location = useLocation();

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-container">
        {/* Left: Brand Logo */}
        <div className="brand-wrapper">
          <Link to="/" className="brand-logo" onClick={closeMobileMenu}>
            <Orbit size={28} className="brand-icon" style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} />
            <span className="brand-title">Space Explorer</span>
          </Link>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav className="nav-menu-wrapper" aria-label="Main Navigation">
          <ul className={`nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
            <li>
              <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/planets" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
                Solar System
              </NavLink>
            </li>
            <li>
              <NavLink to="/constellations" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
                Constellations
              </NavLink>
            </li>
            <li>
              <NavLink to="/iss" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
                ISS Tracker
              </NavLink>
            </li>
            <li>
              <NavLink to="/apod" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
                NASA APOD
              </NavLink>
            </li>
            <li>
              <NavLink to="/mission-log" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
                Mission Log
              </NavLink>
            </li>
            <li>
              <NavLink to="/quiz" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
                Space Quiz
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeMobileMenu}>
                About
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* Right: Actions (Favorites Bookmark + Theme Toggle + Mobile Menu Trigger) */}
        <div className="nav-actions">
          <Link
            to="/favorites"
            className="icon-btn"
            aria-label={`Saved Favorites (${favoritesCount} saved)`}
            title="Saved Favorites"
            onClick={closeMobileMenu}
          >
            <Bookmark size={19} />
            {favoritesCount > 0 && (
              <span className="favorites-badge" aria-label={`${favoritesCount} favorites`}>
                {favoritesCount}
              </span>
            )}
          </Link>

          <ThemeToggle />

          <button
            className="icon-btn nav-toggle"
            onClick={toggleMobileMenu}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
