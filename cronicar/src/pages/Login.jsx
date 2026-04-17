import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const [adresa, setAdresa] = useState('');
  const [parola, setParola] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    fetch('/data/users.json')
      .then(res => res.json())
      .then(users => {
          const userFound = users.find(u => u.email === adresa && u.parola === parola);
          if (userFound) {
              localStorage.setItem('user', JSON.stringify(userFound));
              setTimeout(() => {
                 setIsLoading(false);
                 navigate('/');
                 window.location.reload(); 
              }, 600);
          } else {
              setIsLoading(false);
              setError('Conectare eșuată. Te rugăm să verifici adresa de email și parola introduse!');
          }
      })
      .catch(err => {
          setIsLoading(false);
          setError('Sistemul este momentan indisponibil.');
          console.error(err);
      });
  };

  return (
    <div className="formular">
      <h2 className="text-center brand-font" style={{color: 'var(--primary-color)', marginBottom: '1.5rem'}}>Autentificare Cont</h2>
      <p className="text-center" style={{color: 'var(--text-muted)', marginBottom: '2rem'}}>Introdu datele contului tău pentru a continua.</p>
      
      {error && <p style={{ color: '#e74c3c', textAlign: 'center', backgroundColor: 'rgba(231, 76, 60, 0.1)', padding: '0.8rem', borderRadius: '4px' }}>{error}</p>}
      
      <form onSubmit={handleLogin}>
        <div>
          <label>Adresa de Email</label>
          <input 
            type="email" 
            value={adresa} 
            onChange={(e) => setAdresa(e.target.value)} 
            placeholder="Ex: student@cronicar.ro"
            required 
          />
        </div>
        <div>
          <label>Parola</label>
          <input 
            type="password" 
            value={parola} 
            onChange={(e) => setParola(e.target.value)} 
            placeholder="••••••••"
            required 
          />
        </div>
        <button type="submit" disabled={isLoading} style={{marginTop: '1.5rem'}}>
            {isLoading ? 'Se procesează datele...' : 'Conectare la Cont'}
        </button>
      </form>
      <div className="text-center" style={{marginTop: '2rem'}}>
          <p style={{color: '#888'}}>Nu ești deja înregistrat?</p>
          <p>
            <Link to="/register" style={{color: 'var(--primary-color)', fontWeight: 'bold'}}>Înscrie-te acum</Link>
          </p>
      </div>
    </div>
  );
}

export default Login;
