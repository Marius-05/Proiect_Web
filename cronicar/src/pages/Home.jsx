import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  const caracteristici = [
    {
       icon: "/../images/carusel1.png",
       titlu: "Explorare Detaliată:",
       desc: "Lecții detaliate despre epoci cruciale."
    },
    {
       icon: "../images/carusel2.png",
       titlu: "Multimedia:",
       desc: "Materiale vizuale și hărți istorice."
    },
    {
       icon: "../images/carusel3.png",
       titlu: "Propria Cronică:",
       desc: "Salvează-ți progresul și notele personale."
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % caracteristici.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [caracteristici.length]);

  const slide = caracteristici[currentSlide];

  return (
    <div className="home-container">
      <section className="home-hero">
        <div className="hero-content">
          <h1 className="brand-font home-title">Cronicar</h1>
          <p className="home-subtitle">
            Pășește în <strong>Biblioteca Timpului</strong>. Descoperă istoria interactiv, filă cu filă, într-o călătorie digitală prin secolele uitate.
          </p>
          <div className="hero-buttons">
            <Link to="/lessons">
              <button className="btn-home-start">📜 Începe Călătoria</button>
            </Link>
            <Link to="/register">
              <button className="btn-home-secondary">✒️ Înregistrează-te</button>
            </Link>
          </div>
        </div>
      </section>

      {/* sectiunea de carusel (imagini + text) */}
      <section className="home-info-section">
        <div className="home-card">
          <h2 className="home-features-title brand-font">Ce vei găsi în rafturile noastre?</h2>
          
          <div className="text-carousel-container">
             <div key={currentSlide} className="feature-text-slide">
                <img 
                  src={slide.icon} 
                  alt={slide.titlu}
                  className="feature-image"
                />
                <div className="feature-text-content">
                  <span style={{ fontSize: '1.4rem', color: 'var(--primary-color)', fontWeight: 'bold', display: 'block', marginBottom: '0.6rem' }}>
                    {slide.titlu}
                  </span>
                  <span style={{ fontSize: '1.1rem', color: '#ddd' }}>
                    {slide.desc}
                  </span>
                </div>
             </div>

             <div className="carousel-indicators">
                {caracteristici.map((_, idx) => (
                    <span 
                      key={idx} 
                      className={`carousel-dot ${idx === currentSlide ? 'active' : ''}`}
                      onClick={() => setCurrentSlide(idx)}
                    ></span>
                ))}
             </div>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Home;