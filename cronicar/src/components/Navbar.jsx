import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
    window.location.reload();
  };

  return (
    <header className={`navbar-container ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        
        <Link to="/" className="navbar-brand">
          Cronicar
        </Link>

        {/* Mobile menu icon */}
        <div className="mobile-menu-icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? '✕' : '☰'}
        </div>

        <nav className="nav-content-right">
          <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
            <li><Link to="/" className="nav-item" onClick={() => setIsMobileMenuOpen(false)}>Acasă</Link></li>
            <li><Link to="/lessons" className="nav-item" onClick={() => setIsMobileMenuOpen(false)}>Rafturi</Link></li>
            <li><Link to="/contact" className="nav-item" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link></li>
            
            <div className="nav-divider"></div>

            {user ? (
              <>
                {user.role === 'admin' && (
                  <>
                    <li><Link to="/admin/users" className="nav-item badge admin-badge" onClick={() => setIsMobileMenuOpen(false)}>Gestiune Admin</Link></li>
                    <li><Link to="/profesor" className="nav-item badge prof-badge" onClick={() => setIsMobileMenuOpen(false)}>Editor Cursuri</Link></li>
                  </>
                )}
                {user.role === 'profesor' && (
                  <li><Link to="/profesor" className="nav-item badge prof-badge" onClick={() => setIsMobileMenuOpen(false)}>Profesor</Link></li>
                )}
                <li><Link to="/profile" className="nav-item" onClick={() => setIsMobileMenuOpen(false)}>Profil</Link></li>
                <li><button onClick={handleLogout} className="logout-btn">Ieșire</button></li>
              </>
            ) : (
              <>
                <li><Link to="/login" className="nav-item" onClick={() => setIsMobileMenuOpen(false)}>Log In</Link></li>
                <li><Link to="/register" className="nav-item" onClick={() => setIsMobileMenuOpen(false)}>Înregistrare</Link></li>
              </>
            )}
          </ul>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;