import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './LessonDetail.css';

function LessonDetail() {
  const { id } = useParams();
  const [lectie, setLectie] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isReading, setIsReading] = useState(false);
  
  useEffect(() => {
    fetch('/data/lessons.json')
        .then(res => res.json())
        .then(data => {
            const found = data.find(l => l.id === id);
            setLectie(found);
            setCurrentSlide(0); 
            setIsLoading(false);
        })
        .catch(err => {
            console.error("Eroare la redarea lecției", err);
            setIsLoading(false);
        });
  }, [id]);

  if (isLoading) {
    return <h2 className="text-center brand-font mt-2" style={{color: 'var(--primary-color)'}}>Se încarcă lecția...</h2>;
  }

  if (!lectie) {
    return <h2 className="text-center error-text mt-2">Nu s-a găsit lecția cerută în baza de date!</h2>;
  }

  const userStr = localStorage.getItem('user'); 
  const user = userStr ? JSON.parse(userStr) : null;
  const testSustinutDeja = user?.role === 'normal' && lectie && user?.istoricTeste?.find(test => test.lectie === lectie.titlu);

  const slides = lectie.continut || [];

  const handleNext = () => {
      if (currentSlide < slides.length - 1) setCurrentSlide(currentSlide + 1);
  };

  const handlePrev = () => {
      if (currentSlide > 0) setCurrentSlide(currentSlide - 1);
  };

  const slideCurent = slides[currentSlide];

  const progress = slides.length > 1 ? Math.round(((currentSlide + 1) / slides.length) * 100) : 100;

  return (
    <div className="lesson-detail-container">
      <h2 className="text-center brand-font lesson-detail-title">{lectie.titlu}</h2>

      {/* bara de progres */}
      {isReading && slides.length > 1 && (
        <div className="progress-bar-wrapper">
          <div className="progress-bar-track">
            <div
              className="progress-bar-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="progress-bar-label">{progress}% parcurs</span>
        </div>
      )}
      
      {!isReading ? (
          <div className="lesson-intro-view">
              <h3 style={{color:'var(--primary-color)', marginBottom: '1rem', fontSize: '1.5rem'}}>Rezumat Introductiv:</h3>
              <p style={{fontSize: '1.2rem', color: '#ccc', fontStyle: 'italic', lineHeight: '1.8'}}>{lectie.descriere}</p>
              
              {/* sectiune recenzii preluate din json */}
              <div className="reviews-read-section" style={{marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #333'}}>
                 <h3 className="brand-font" style={{color: 'var(--text-main)', fontSize: '1.2rem', marginBottom: '1.5rem'}}>
                    Sfatul Cronicarilor (Recenzii Publice)
                 </h3>
                 {lectie.recenzii && lectie.recenzii.length > 0 ? (
                     <div className="reviews-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem'}}>
                         {lectie.recenzii.map((r, index) => (
                             <div key={index} className="single-review-card" style={{backgroundColor: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '8px', border: '1px solid #222'}}>
                                 <div style={{display:'flex', justifyContent:'space-between', marginBottom:'0.8rem'}}>
                                     <strong style={{color:'var(--text-muted)'}}>{r.utilizator}</strong>
                                     <span style={{color:'var(--primary-color)', fontSize: '1.2rem'}}>{"★".repeat(r.stele) + "☆".repeat(5-r.stele)}</span>
                                 </div>
                                 <p style={{fontSize:'0.9rem', color:'#aaa', fontStyle:'italic', margin: 0}}>"{r.mesaj}"</p>
                             </div>
                         ))}
                     </div>
                 ) : (
                     <p style={{color: '#888', fontStyle: 'italic', fontSize: '0.9rem'}}>Nu există încă recenzii pentru această lecție.</p>
                 )}
              </div>
              
              {!user ? (
                 <div style={{ marginTop: '3rem', padding: '2.5rem', backgroundColor: '#111', borderRadius: '8px', border: '1px dashed #555', textAlign: 'center' }}>
                   <p className="error-text mb-1" style={{fontSize: '1.3rem', margin: 0, color: '#f1c40f'}}>🔒 Conținut Restricționat</p>
                   <p style={{color: '#aaa', margin: '1rem 0 2rem 0'}}>Trebuie să fii autentificat cu un cont activ pentru a citi integral lecția, a vedea galeria foto și a susține testul.</p>
                   <Link to="/login"><button style={{ width: '250px' }}>Autentificare</button></Link>
                 </div>
              ) : (
                 <div className="text-center mt-3" style={{marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #333'}}>
                    <button onClick={() => setIsReading(true)} style={{fontSize: '1.2rem', padding: '1rem 3rem'}}>📖 Începe Lecția</button>
                 </div>
              )}
          </div>
      ) : (
          <div className="lesson-reading-view">
             <div className="lesson-slide-viewer">
                 <div className="slide-content">
                     <div className="lesson-detail-text">
                        <p>{slideCurent?.text}</p>
                     </div>

                     {slideCurent && slideCurent.imagini && slideCurent.imagini.length > 0 && (
                         <div className="mt-2 mb-2">
                             <h3 className="gallery-title brand-font" style={{fontSize: '1.2rem', marginTop: '2rem'}}>🖼️ Galerie Imagini pentru această secțiune</h3>
                             <div className="lesson-gallery">
                               {slideCurent.imagini.map((img, index) => (
                                 <img key={index} src={img} alt={`Imagine slide ${currentSlide} - ${index}`} className="lesson-gallery-img" />
                               ))}
                             </div>
                         </div>
                     )}
                 </div>
                 
                 {slides.length > 1 && (
                     <div className="slide-controls">
                         <button 
                             onClick={handlePrev} 
                             disabled={currentSlide === 0}
                             className={`btn-slide ${currentSlide === 0 ? 'btn-slide-disabled' : ''}`}>
                             &laquo; Pagina Anterioară
                         </button>
                         <span className="slide-indicator">Pagina {currentSlide + 1} / {slides.length}</span>
                         <button 
                             onClick={handleNext} 
                             disabled={currentSlide === slides.length - 1}
                             className={`btn-slide ${currentSlide === slides.length - 1 ? 'btn-slide-disabled' : ''}`}>
                             Pagina Următoare &raquo;
                         </button>
                     </div>
                 )}
             </div>

             {currentSlide === slides.length - 1 && (
                 <div className="text-center animated-fade" style={{marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #333'}}>
                     {user.role !== 'normal' ? (
                         <p style={{color: '#aaa', padding: '1.5rem', border: '1px dashed #555', borderRadius: '8px', backgroundColor: '#111'}}>
                             📜 <strong>Vizualizare Privilegiată ({user.role === 'admin' ? 'Administrator' : 'Profesor'})</strong><br/><br/>
                             Susținerea testelor de verificare a cunoștințelor este o caracteristică destinată exclusiv conturilor de tip Student.
                         </p>
                     ) : !lectie.quiz ? (
                         <p style={{color: '#888', padding: '1rem', border: '1px solid #333', borderRadius: '8px'}}>Această lecție nu are încă un test de verificare asociat.</p>
                     ) : testSustinutDeja ? (
                         <div style={{color: '#2ecc71', padding: '1.5rem', border: '1px solid #2ecc71', borderRadius: '8px', backgroundColor: 'rgba(46, 204, 113, 0.1)'}}>
                             <h4 style={{marginBottom: '0.5rem', color: '#2ecc71'}}>✅ Ai parcurs evaluarea</h4>
                             <p style={{color: '#aaa', marginBottom: '1.5rem'}}>Ai susținut deja testul aferent acestei lecții și ai obținut nota: <strong>{testSustinutDeja.scor}</strong>.</p>
                             <Link to={`/lesson/${id}/quiz`}>
                                 <button style={{backgroundColor: '#f1c40f', color: '#111', fontWeight: 'bold', padding: '0.8rem 2rem', border: 'none'}}>💰 Re-susține Testul (Paywall)</button>
                             </Link>
                         </div>
                     ) : (
                         <Link to={`/lesson/${id}/quiz`}>
                           <button className="btn-quiz" style={{transform: 'scale(1.1)', padding: '1.2rem 3rem'}}>Susține Testul de Cunoștințe</button>
                         </Link>
                     )}
                 </div>
             )}
          </div>
      )}
    </div>
  );
}

export default LessonDetail;
