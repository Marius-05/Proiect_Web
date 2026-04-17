import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const [nume, setNume] = useState('');
  const [email, setEmail] = useState('');
  const [parola, setParola] = useState('');
  const [confirmaParola, setConfirmaParola] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');

    if (parola !== confirmaParola) {
      setError('Parolele introduse nu se potrivesc!');
      return;
    }

    setSuccess('Contul a fost creat cu succes! (Navigare spre Login în 3s...)');
    
    setTimeout(() => {
        navigate('/login');
    }, 3500);
  };

  return (
    <div className="formular">
      <h2 className="text-center brand-font" style={{color: 'var(--primary-color)', marginBottom: '1.5rem'}}>Creare Cont Nou</h2>
      <p className="text-center" style={{color: 'var(--text-muted)', marginBottom: '2rem'}}>Devino membru pentru a avea acces la toate funcționalitățile.</p>
      
      {error && <p style={{ color: '#e74c3c', textAlign: 'center', backgroundColor: 'rgba(231, 76, 60, 0.1)', padding: '0.8rem', borderRadius: '4px' }}>{error}</p>}
      {success && <p style={{ color: '#2ecc71', textAlign: 'center', backgroundColor: 'rgba(46, 204, 113, 0.1)', padding: '0.8rem', borderRadius: '4px' }}>{success}</p>}
      
      <form onSubmit={handleRegister}>
        <div>
          <label>Nume Complet</label>
          <input 
            type="text" 
            value={nume} 
            onChange={(e) => setNume(e.target.value)} 
            placeholder="Ex: Iulius Cezar"
            required 
            disabled={success !== ''}
          />
        </div>
        <div>
          <label>Adresă de Email</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="Ex: iulius@roma.ro"
            required 
            disabled={success !== ''}
          />
        </div>
        <div>
          <label>Parolă</label>
          <input 
            type="password" 
            value={parola} 
            onChange={(e) => setParola(e.target.value)} 
            placeholder="••••••••"
            required 
            disabled={success !== ''}
          />
        </div>
        <div>
          <label>Confirmă Parola</label>
          <input 
            type="password" 
            value={confirmaParola} 
            onChange={(e) => setConfirmaParola(e.target.value)} 
            placeholder="••••••••"
            required 
            disabled={success !== ''}
          />
        </div>
        <button type="submit" style={{marginTop: '1.5rem'}} disabled={success !== ''}>Înregistrare Cont</button>
      </form>
      
      <div className="text-center" style={{marginTop: '2rem'}}>
          <p style={{color: '#888'}}>Ai deja un cont creat?</p>
          <p>
            <Link to="/login" style={{color: 'var(--primary-color)', fontWeight: 'bold'}}>Mergi către pagina de Conectare</Link>
          </p>
      </div>
    </div>
  );
}

export default Register;