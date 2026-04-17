import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css'; 

function ProfessorDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [showForm, setShowForm] = useState(false);
  const [activeEditLessonId, setActiveEditLessonId] = useState(null);
  const [titlu, setTitlu] = useState('');
  const [descriere, setDescriere] = useState('');
  const [slidesData, setSlidesData] = useState([{ text: '', imagini: '' }]);

  const [activeQuizLesson, setActiveQuizLesson] = useState(null);
  const [quizQuestions, setQuizQuestions] = useState([]);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      navigate('/login');
      return;
    }
    const u = JSON.parse(userStr);
    if (u.role !== 'profesor' && u.role !== 'admin') {
      alert('Acces restricționat! Doar cadrele didactice sau responsabilii de machetă au permisiunea să acceseze panoul.');
      navigate('/');
      return;
    }
    setUser(u);
    incarcaLectii(u.email);
  }, [navigate]);

  const incarcaLectii = (email) => {
    fetch('/data/lessons.json')
        .then(res => res.json())
        .then(data => {
            setLessons(data.filter(l => l.autor === email));
            setIsLoading(false);
        })
        .catch(err => {
            console.error(err);
            setIsLoading(false);
        });
  };

  const adaugSlide = () => {
    setSlidesData([...slidesData, { text: '', imagini: '' }]);
  };

  const stergeSlide = (index) => {
    if(slidesData.length > 1) {
        setSlidesData(slidesData.filter((_, i) => i !== index));
    }
  };

  const actualizeazaSlide = (index, field, value) => {
      const newSlides = [...slidesData];
      newSlides[index][field] = value;
      setSlidesData(newSlides);
  };

  const openLessonEditor = (lessonId) => {
    const lesson = lessons.find(l => l.id === lessonId);
    if (lesson) {
       setTitlu(lesson.titlu);
       setDescriere(lesson.descriere || '');
       if (lesson.continut && lesson.continut.length > 0) {
           const mappedSlides = lesson.continut.map(c => ({
               text: c.text || '',
               imagini: c.imagini ? c.imagini.join(', ') : ''
           }));
           setSlidesData(mappedSlides);
       } else {
           setSlidesData([{text: '', imagini: ''}]);
       }
       setActiveEditLessonId(lesson.id);
       setShowForm(true);
       setActiveQuizLesson(null);
    }
  };

  const resetForm = () => {
    setTitlu(''); setDescriere(''); setSlidesData([{text: '', imagini: ''}]);
    setActiveEditLessonId(null);
    setShowForm(false);
  };

  const handleCreateLesson = (e) => {
    e.preventDefault();
    if (activeEditLessonId) {
        alert('Lecția a fost actualizată cu succes! (Machetă Vizuală)');
    } else {
        alert('Minunat! Lecția nouă a fost creată. (Machetă Vizuală)');
    }
    resetForm();
  };

  const openQuizForm = (lessonId) => {
    const lesson = lessons.find(l => l.id === lessonId);
    if (lesson && lesson.quiz && Array.isArray(lesson.quiz)) {
       setQuizQuestions(JSON.parse(JSON.stringify(lesson.quiz)));
    } else {
       setQuizQuestions([]);
    }
    setActiveQuizLesson(lessonId);
    setShowForm(false);
  };

  const handleAddQuestion = () => {
    setQuizQuestions([...quizQuestions, { intrebare: '', variante: ['', '', ''], corect: 0 }]);
  };

  const handleRemoveQuestion = (idx) => {
    setQuizQuestions(quizQuestions.filter((_, i) => i !== idx));
  };

  const actualizeazaIntrebare = (idx, field, value) => {
    const newQ = [...quizQuestions];
    newQ[idx][field] = value;
    setQuizQuestions(newQ);
  };

  const actualizeazaVarianta = (qIdx, varIdx, value) => {
    const newQ = [...quizQuestions];
    newQ[qIdx].variante[varIdx] = value;
    setQuizQuestions(newQ);
  };

  const handleSaveQuiz = (e) => {
    e.preventDefault();
    alert('Răspuns interceptat cu succes! Cele ' + quizQuestions.length + ' întrebări ar fi salvate de backend. (Mod static vizual: formular demonstrativ).');
    setActiveQuizLesson(null);
  };

  const handleDelete = (lessonId) => {
    if(window.confirm('Ești sigur că dorești să ștergi definitiv acest conținut?')) {
        alert('Comandă inițiată cu succes! (Mod Static Frontend: acțiune nepersistentă).');
    }
  };

  if (!user) return null;

  return (
    <div>
      <h2 className="table-header brand-font text-center">✒️ Panou Acțiuni Editor</h2>
      <p className="text-center" style={{color: '#aaa', marginBottom: '2rem'}}>Aici poți crea lecții noi și să le atașezi teste grilă complexe.</p>
      
      <div className="text-center mb-2">
         <button onClick={showForm ? resetForm : () => setShowForm(true)} style={{width: 'auto'}}>
            {showForm ? 'Anulează Crearea / Editarea' : 'Lansare Editor Lecție Nouă'}
         </button>
      </div>

      {showForm && (
        <div className="formular mb-2" style={{maxWidth: '800px'}}>
           <h3 className="brand-font mb-1 text-center" style={{color: 'var(--primary-color)'}}>
               {activeEditLessonId ? 'Editare Curs Existent' : 'Creare Curs Nou'} (Formular Machetă)
           </h3>
           <form onSubmit={handleCreateLesson}>
               <input type="text" placeholder="Titlul Lecției" value={titlu} onChange={e=>setTitlu(e.target.value)} required />
               <textarea placeholder="Descriere scurtă (ceea ce vor vedea vizitatorii standard)" rows="2" value={descriere} onChange={e=>setDescriere(e.target.value)} required />
               
               <div style={{marginTop: '2rem', borderTop: '1px solid #333', paddingTop: '1rem'}}>
                   {slidesData.map((s, idx) => (
                       <div key={idx} style={{backgroundColor: '#1a1a1a', padding: '1.5rem', borderRadius: '8px', marginBottom: '1rem', border: '1px solid #333'}}>
                           <h4 className="brand-font mb-1" style={{color: 'var(--primary-color)'}}>Pagina / Secțiunea {idx + 1}</h4>
                           <textarea 
                               placeholder="Informația principală a slide-ului..." 
                               rows="4" 
                               value={s.text} 
                               onChange={e=>actualizeazaSlide(idx, 'text', e.target.value)} 
                               required 
                           />
                           <input 
                               type="text" 
                               placeholder="Link-uri/URL-uri pentru imagini (separate prin VIRGULĂ). Exemplu: img1, img2" 
                               value={s.imagini} 
                               onChange={e=>actualizeazaSlide(idx, 'imagini', e.target.value)} 
                           />
                           {slidesData.length > 1 && (
                               <button type="button" onClick={() => stergeSlide(idx)} style={{backgroundColor: 'transparent', color: '#e74c3c', border: '1px solid #e74c3c', marginTop: '0.5rem', padding: '0.5rem'}}>
                                   Șterge acest Slide
                               </button>
                           )}
                       </div>
                   ))}
               </div>

               <button type="button" onClick={adaugSlide} style={{backgroundColor: 'transparent', color: '#2ecc71', border: '2px dashed #2ecc71', width: '100%', marginBottom: '2rem'}}>
                   + Adaugă încă o Secțiune în Lecție
               </button>

               <button type="submit" style={{width: '100%'}}>Trimite Formularul (Machetă Vizuală)</button>
           </form>
        </div>
      )}

      {activeQuizLesson && (
        <div className="formular mb-2" style={{maxWidth: '800px', border: '1px solid #3498db'}}>
           <h3 className="brand-font mb-1 text-center" style={{color: '#3498db'}}>Gestiune Test Grilă (Întrebări)</h3>
           <form onSubmit={handleSaveQuiz} style={{display: 'flex', flexDirection: 'column'}}>
               {quizQuestions.length === 0 ? (
                   <p className="text-center" style={{color: '#aaa', margin: '1rem 0 2rem 0'}}>Acest test nu conține încă întrebări.</p>
               ) : quizQuestions.map((q, qIdx) => (
                   <div key={qIdx} style={{padding: '1.5rem', border: '1px dotted #555', borderRadius: '8px', marginBottom: '1.5rem', backgroundColor: '#111'}}>
                       <h4 style={{color: '#3498db', marginBottom: '1rem'}}>Întrebarea #{qIdx + 1}</h4>
                       <textarea placeholder="Introduceți textul întrebării..." rows="2" value={q.intrebare} onChange={e=>actualizeazaIntrebare(qIdx, 'intrebare', e.target.value)} required style={{marginBottom: '1rem'}} />
                       
                       <input type="text" placeholder="Varianta de Examen A" value={q.variante[0]} onChange={e=>actualizeazaVarianta(qIdx, 0, e.target.value)} required />
                       <input type="text" placeholder="Varianta de Examen B" value={q.variante[1]} onChange={e=>actualizeazaVarianta(qIdx, 1, e.target.value)} required />
                       <input type="text" placeholder="Varianta de Examen C" value={q.variante[2]} onChange={e=>actualizeazaVarianta(qIdx, 2, e.target.value)} required />
                       
                       <label style={{display: 'block', marginBottom: '0.5rem', color: '#ccc'}}>Selectați răspunsul corect:</label>
                       <select value={q.corect} onChange={e=>actualizeazaIntrebare(qIdx, 'corect', parseInt(e.target.value))} required style={{marginBottom: '1rem'}}>
                           <option value="0">Opțiunea A reprezintă răspunsul corect</option>
                           <option value="1">Opțiunea B reprezintă răspunsul corect</option>
                           <option value="2">Opțiunea C reprezintă răspunsul corect</option>
                       </select>
                       
                       <button type="button" onClick={() => handleRemoveQuestion(qIdx)} style={{backgroundColor: 'transparent', color: '#e74c3c', border: '1px solid #e74c3c', width: '100%', padding: '0.8rem'}}>
                           Șterge această întrebare din test
                       </button>
                   </div>
               ))}
               
               <button type="button" onClick={handleAddQuestion} style={{backgroundColor: 'transparent', color: '#3498db', border: '2px dashed #3498db', width: '100%', marginBottom: '2rem', padding: '1rem'}}>
                   + Adaugă o Nouă Întrebare
               </button>

               <button type="submit" style={{backgroundColor: '#3498db', width: '100%', marginBottom: '1rem'}}>Salvează Structura Testului</button>
               <button type="button" onClick={() => setActiveQuizLesson(null)} style={{backgroundColor: 'transparent', color: '#aaa', width: '100%'}}>Închide Editorul</button>
           </form>
        </div>
      )}

      <div className="admin-table-container">
        <table>
          <thead>
            <tr>
              <th>Titlul Lecției Deschise</th>
              <th>Status Aprobare Admin</th>
              <th>Conține Test?</th>
              <th>Acțiuni Gestiune</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan="4" className="text-center" style={{color: 'var(--primary-color)'}}>Se încarcă baza...</td></tr>}
            {!isLoading && lessons.length === 0 && <tr><td colSpan="4" className="text-center" style={{color: '#888'}}>Nu ai publicat încă nicio lecție pentru a fi evaluată.</td></tr>}
            {!isLoading && lessons.map((l, idx) => (
              <tr key={idx}>
                <td style={{fontWeight: '500', color: 'var(--text-main)'}}>{l.titlu}</td>
                <td>
                  <span className={`role-badge`} style={{backgroundColor: l.status === 'approved' ? 'rgba(46, 204, 113, 0.2)' : (l.status === 'rejected' ? 'rgba(231, 76, 60, 0.2)' : 'rgba(241, 196, 15, 0.2)'), color: l.status === 'approved' ? '#2ecc71' : (l.status === 'rejected' ? '#e74c3c' : '#f1c40f'), border: `1px solid ${l.status === 'approved' ? '#2ecc71' : (l.status === 'rejected' ? '#e74c3c' : '#f1c40f')}`}}>
                    {l.status === 'approved' ? 'APROBAT' : (l.status === 'rejected' ? 'RESPINS' : 'ÎN AȘTEPTARE')}
                  </span>
                </td>
                <td style={{color: (l.quiz && Array.isArray(l.quiz) && l.quiz.length>0) ? '#2ecc71' : '#aaa'}}>
                    {(l.quiz && Array.isArray(l.quiz) && l.quiz.length>0) ? `Da, ${l.quiz.length} întrebări` : 'Nu este configurat'}
                </td>
                <td style={{display: 'flex', gap: '0.5rem', justifyContent: 'center', alignItems: 'center'}}>
                  <button onClick={() => openLessonEditor(l.id)} className="btn-promote" title="Editează Lecția" style={{backgroundColor: '#e67e22', padding: '0.6rem 0.8rem', minWidth: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                      📖
                  </button>
                  <button onClick={() => openQuizForm(l.id)} className="btn-promote" title={(l.quiz && Array.isArray(l.quiz) && l.quiz.length>0) ? 'Modifică Test' : 'Adaugă Test'} style={{backgroundColor: '#3498db', padding: '0.6rem 0.8rem', minWidth: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                      ✍️
                  </button>
                  <button onClick={() => handleDelete(l.id)} className="btn-delete" title="Elimină" style={{padding: '0.6rem 0.8rem', minWidth: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: 0}}>
                      🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProfessorDashboard;
