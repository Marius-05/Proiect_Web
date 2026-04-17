import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const gmapsLink = "https://www.google.com/maps/search/?api=1&query=Universitate,Bucuresti,Romania";
  
  //state pentru formular mock
  const [formSended, setFormSended] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSended(true);
    setTimeout(() => setFormSended(false), 5000);
  };

  return (
    <div className="contact-container">
      <h2 className="text-center brand-font" style={{fontSize: '2.5rem', marginBottom: '2rem'}}>Contact</h2>
      
      <div className="contact-card">
        
        {/* date de contact & social media */}
        <div className="contact-info">
          <h3 className="contact-info-title brand-font">Unde se află cronicarii?</h3>
          <p style={{color: '#aaa', marginBottom: '2rem'}}>Pentru orice fel de nelămurire, completare de arhive sau discuții amicale despre istorie, ne poți găsi aici:</p>
          
          <div className="contact-item">
            <span className="contact-icon">📍</span>
            <div>
              <strong style={{color: 'var(--text-main)'}}>Adresă Sediul Central:</strong><br/>
              <span style={{color: '#ccc'}}>Bulevardul Istoriei, Nr. 45<br/>București, România</span>
            </div>
          </div>
          
          <div className="contact-item">
            <span className="contact-icon">✉️</span>
            <div>
              <strong style={{color: 'var(--text-main)'}}>Email:</strong><br/>
              <span style={{color: '#ccc'}}>contact@cronicar-arhiva.ro</span>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-icon">📞</span>
            <div>
              <strong style={{color: 'var(--text-main)'}}>Telefon:</strong><br/>
              <span style={{color: '#ccc'}}>+40 123 456 789</span>
            </div>
          </div>

          {/* sectiune social media */}
          <div className="social-media-links" style={{marginTop: '3rem'}}>
            <h4 className="brand-font" style={{color: 'var(--primary-color)', marginBottom: '1rem', borderBottom: '1px solid #333', paddingBottom: '0.5rem'}}>Rețelele noastre de Social Media:</h4>
            <div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap'}}>
               <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon facebook">📘 Facebook</a>
               <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon instagram">📸 Instagram</a>
               <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon linkedin">💼 LinkedIn</a>
            </div>
          </div>
        </div>

        {/* formular trimitere email si harta interactiva */}
        <div className="form-map-container">
          
          {/* formular trimitere email */}
          <div className="email-form-section" style={{marginBottom: '3rem'}}>
             <h3 className="contact-info-title brand-font" style={{marginBottom: '1rem'}}>Trimitere Email Rapid</h3>
             {formSended ? (
                 <div style={{padding: '1.5rem', backgroundColor: 'rgba(46, 204, 113, 0.1)', border: '1px solid #2ecc71', borderRadius: '8px', color: '#2ecc71', textAlign: 'center'}}>
                    ✅ Mesajul tău a fost trimis electronic cu succes! Echipa noastră va răspunde în curând.
                 </div>
             ) : (
                 <form onSubmit={handleSubmit} className="contact-form-mock">
                    <input type="text" placeholder="Numele tău complet" required style={{marginBottom: '1rem', width: '100%', padding: '0.8rem', backgroundColor: '#111', border: '1px solid #333', color: '#fff', borderRadius: '4px'}} />
                    <input type="email" placeholder="Adresa ta de email" required style={{marginBottom: '1rem', width: '100%', padding: '0.8rem', backgroundColor: '#111', border: '1px solid #333', color: '#fff', borderRadius: '4px'}} />
                    <textarea placeholder="Scrie mesajul tău aici..." rows="4" required style={{marginBottom: '1rem', width: '100%', padding: '0.8rem', backgroundColor: '#111', border: '1px solid #333', color: '#fff', borderRadius: '4px', resize: 'vertical', minHeight: '100px', maxHeight: '250px'}}></textarea>
                    <button type="submit" style={{width: '100%'}}>Trimite Mesajul</button>
                 </form>
             )}
          </div>

          {/* partea da harta */}
          <h3 className="contact-info-title brand-font" style={{marginBottom: '1rem'}}>Locația pe Hartă</h3>
          <a href={gmapsLink} target="_blank" rel="noreferrer" style={{textDecoration: 'none'}}>
            <div className="map-box">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Harta Cronicar" className="map-image" />
              <div className="map-overlay">
                <span className="pin-icon">📍</span>
                <button className="btn-maps mt-1">Deschide Google Maps</button>
              </div>
            </div>
          </a>
        </div>

      </div>
    </div>
  );
}

export default Contact;
