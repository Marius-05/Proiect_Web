import React from 'react';
import './Footer.css';

function Footer() {
    const an = new Date().getFullYear();
    return (
        <footer className="footer-container">
            <p className="footer-text">&copy; {an} <strong>Cronicar</strong> - Platformă Educațională de Istorie.</p>
            <p className="footer-subtext">Fiecare eveniment are o poveste. Află-o aici.</p>
        </footer>
    );
}

export default Footer;
