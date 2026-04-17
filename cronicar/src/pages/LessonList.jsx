import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './LessonList.css';

function LessonList() {
  const [lessons, setLessons] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [search, setSearch] = useState('');
  const [epoch, setEpoch] = useState('toate');

  useEffect(() => {
    fetch('/data/lessons.json')
      .then(res => res.json())
      .then(data => {
        setLessons(data.filter(l => l.status === 'approved'));
        setIsLoading(false);
      })
      .catch(err => {
        console.error("Nu s-au putut încărca lecțiile", err);
        setIsLoading(false);
      });
  }, []);

  const filtered = lessons.filter(l => {
      const matchSearch = l.titlu.toLowerCase().includes(search.toLowerCase()) || l.descriere.toLowerCase().includes(search.toLowerCase());
      
      let matchEpoch = true;
      if (epoch === 'antica') matchEpoch = l.id.includes('antichitate');
      else if (epoch === 'medie') matchEpoch = l.id.includes('evul-mediu') || l.id.includes('medieval') || l.id.includes('cavaleri');
      else if (epoch === 'moderna') matchEpoch = l.id.includes('moderna') || l.id.includes('renastere');

      return matchSearch && matchEpoch;
  });

  return (
    <div className="lessons-page-container">
      <h2 className="text-center brand-font" style={{fontSize: '2.5rem', marginBottom: '0.5rem'}}>Lecții Disponibile</h2>
      <p style={{color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem'}}>Alege lecția pe care dorești să o studiezi.</p>
      
      <div className="filter-bar">
          <input 
              type="text" 
              placeholder="🔍 Caută după cuvinte cheie (ex: Imperiu, Război)..." 
              value={search} 
              onChange={e => setSearch(e.target.value)}
              className="search-input"
          />
          <select value={epoch} onChange={e => setEpoch(e.target.value)} className="epoch-select">
              <option value="toate">Toate Epocile Istorice</option>
              <option value="antica">Antichitate (Roma, Grecia)</option>
              <option value="medie">Evul Mediu (Cavaleri)</option>
              <option value="moderna">Epoca Modernă / Renașterea</option>
          </select>
      </div>

      <div className="lessons-container">
        {isLoading ? (
          <p style={{color: 'var(--primary-color)'}}>Se încarcă lecțiile din baza de date...</p>
        ) : filtered.length === 0 ? (
          <p style={{color: '#888', marginTop: '2rem', fontSize: '1.1rem'}}>Nu s-a găsit nicio lecție care să corespundă criteriilor selectate.</p>
        ) : (
          filtered.map(lesson => (
            <div key={lesson.id} className="lesson-card">
              <h3 className="lesson-card-title brand-font">{lesson.titlu}</h3>
              <p className="lesson-card-desc">{lesson.descriere}</p>
              <Link to={`/lesson/${lesson.id}`} style={{ width: '100%', textDecoration: 'none' }}>
                <button className="btn-study">Vezi Lecția</button>
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default LessonList;
