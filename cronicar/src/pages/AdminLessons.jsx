import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Admin.css';

function AdminLessons() {
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      navigate('/login');
      return;
    }
    const user = JSON.parse(userStr);
    if (user.role !== 'admin') {
      alert('Acces respins! Doar administratorii pot accesa acest modul.');
      navigate('/');
      return;
    }

    incarcaLectii();
  }, [navigate]);

  const incarcaLectii = () => {
      fetch('/data/lessons.json')
          .then(res => res.json())
          .then(data => {
              setLessons(data);
              setIsLoading(false);
          })
          .catch(err => {
              console.error(err);
              setIsLoading(false);
          });
  };

  const handleMockupActiune = (actiune) => {
      alert(`Actiune marcată vizual: "${actiune}"! (Mod Static JSON - nu persistă după refreshul paginii).`);
  };

  return (
    <div>
      <h2 className="table-header brand-font text-center">⚙️ Panou Administrare - Gestiune Lecții</h2>
      <p className="text-center" style={{color: '#aaa', marginBottom: '2rem'}}>Aici poți examina cererile de publicare pentru lecțiile propuse de Profesori.</p>
      
      <div className="admin-table-container">
        <table>
          <thead>
            <tr>
              <th>Titlul Lecției Educaționale</th>
              <th>Autorul (Profesor)</th>
              <th>Status Curent</th>
              <th>Acțiuni de Validare</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan="4" className="text-center" style={{color: 'var(--primary-color)'}}>Se încarcă lecțiile...</td></tr>}
            {!isLoading && lessons.length === 0 && <tr><td colSpan="4" className="text-center" style={{color: '#888'}}>Baza de date este goală.</td></tr>}
            {!isLoading && lessons.map((l, idx) => (
              <tr key={idx}>
                <td style={{fontWeight: '500', color: 'var(--primary-color)'}}>{l.titlu}</td>
                <td style={{color: '#aaa'}}>{l.autor}</td>
                <td>
                  <span className={`role-badge`} style={{
                      backgroundColor: l.status === 'approved' ? 'rgba(46, 204, 113, 0.2)' : (l.status === 'rejected' ? 'rgba(231, 76, 60, 0.2)' : 'rgba(241, 196, 15, 0.2)'),
                      color: l.status === 'approved' ? '#2ecc71' : (l.status === 'rejected' ? '#e74c3c' : '#f1c40f'),
                      border: `1px solid ${l.status === 'approved' ? '#2ecc71' : (l.status === 'rejected' ? '#e74c3c' : '#f1c40f')}`
                  }}>
                    {l.status === 'approved' ? 'PUBLICAT' : (l.status === 'rejected' ? 'RESPINS' : 'ÎN AȘTEPTARE')}
                  </span>
                </td>
                <td>
                  {l.status === 'pending' && (
                      <>
                          <button onClick={() => handleMockupActiune('Aprobată')} className="btn-promote" style={{backgroundColor: '#27ae60', marginRight: '0.4rem'}}> Aprobă Formularul </button>
                          <button onClick={() => handleMockupActiune('Respinsă')} className="btn-delete" style={{backgroundColor: '#e67e22', marginRight: '0.4rem'}}> Respinge </button>
                      </>
                  )}
                  {l.status === 'rejected' && (
                      <button onClick={() => handleMockupActiune('Aprobată Ulterior')} className="btn-promote" style={{backgroundColor: '#27ae60', marginRight: '0.4rem'}}> Aprobă Acum </button>
                  )}
                  {l.status === 'approved' && (
                      <span style={{color: '#555', marginRight: '1rem', fontStyle: 'italic'}}>Aprobat</span>
                  )}
                  <button onClick={() => handleMockupActiune('Ștearsă din Platformă')} className="btn-delete"> Șterge Definitiv </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="btn-back-wrap text-center mt-2">
        <Link to="/admin/users"><button className="btn-back">Întoarce-te la Gestiune Utilizatori</button></Link>
      </div>
    </div>
  );
}

export default AdminLessons;
