import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './Quiz.css';

function Quiz() {
    const { id } = useParams();
    
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [raspunsSelectat, setRaspunsSelectat] = useState(null);
    
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    
    const [titluLectie, setTitluLectie] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [isReviewed, setIsReviewed] = useState(false);

    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    const userRole = user ? user.role : 'guest';

    useEffect(() => {
        fetch('/data/lessons.json')
            .then(res => res.json())
            .then(data => {
                const found = data.find(l => l.id === id);
                if (found && found.quiz && Array.isArray(found.quiz) && found.quiz.length > 0) {
                    setQuestions(found.quiz);
                    setTitluLectie(found.titlu);
                }
                setIsLoading(false);
            })
            .catch(err => {
                console.error("Nu s-a putut încărca testul", err);
                setIsLoading(false);
            });
    }, [id]);

    if (userRole !== 'normal') {
        return <h2 className="text-center mt-2 brand-font" style={{color: '#e74c3c'}}>🚫 Numai Studenții pot intra în pagina de testare.</h2>;
    }

    if (isLoading) return <h2 className="text-center mt-2 brand-font" style={{color: 'var(--primary-color)'}}>Se încarcă testul...</h2>;

    if (questions.length === 0) return <h2 className="text-center mt-2 brand-font" style={{color: 'var(--primary-color)'}}>Acest test nu a fost găsit sau nu are întrebări!</h2>;

    const handlePayRetake = () => {
        alert('Doar Frontend! Într-o aplicație completă, s-ar debita suma de 100 Monezi, iar testul ar fi restartat fără a suprascrie baza de date localStorage.');
    };

    const testSustinutDeja = userRole === 'normal' && titluLectie && user?.istoricTeste?.find(test => test.lectie === titluLectie);
    if (testSustinutDeja) {
        return (
             <div className="text-center" style={{marginTop: '4rem', padding: '2rem', backgroundColor: '#111', borderRadius: '12px', border: '1px solid #333', maxWidth: '600px', margin: '4rem auto 0 auto'}}>
                <h2 className="brand-font" style={{color: '#2ecc71'}}>✅ Ai parcurs acest Test!</h2>
                <p style={{color: '#aaa', marginTop: '1rem', fontSize: '1.2rem'}}>Ai primit deja nota <strong>{testSustinutDeja.scor}</strong> la acest test asociat lecției.</p>
                
                <div style={{marginTop: '2rem', paddingTop: '2rem', borderTop: '1px dashed #444'}}>
                   <h3 style={{color: '#f1c40f', marginBottom: '1rem'}}>Dorești să-ți reevaluezi performanța?</h3>
                   <p style={{color: '#888', fontSize: '0.9rem', marginBottom: '1.5rem'}}>Deblochează o nouă tentativă pentru 100 Monezi 🪙. Portofelul tău curent: <strong>{user?.monezi || 0} 🪙</strong></p>
                   
                   <div style={{display: 'flex', gap: '1rem', justifyContent: 'center'}}>
                       <Link to="/lessons" style={{flex: 1}}><button style={{width: '100%', backgroundColor: 'transparent', border: '1px solid #555', color: '#ccc', padding: '1rem'}}>Revino la Cărți</button></Link>
                       <button onClick={handlePayRetake} style={{flex: 1, backgroundColor: '#f1c40f', color: '#111', fontWeight: 'bold', padding: '1rem', border: 'none'}}>Plătește 100 🪙</button>
                   </div>
                </div>
             </div>
        );
    }

    const urmatoareaIntrebare = () => {
        const cQ = questions[currentQuestionIndex];
        let wasCorrect = (raspunsSelectat === cQ.corect);
        
        let newScore = score;
        if (wasCorrect) newScore += 1;
        
        setScore(newScore);

        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setRaspunsSelectat(null);
        } else {
            setIsFinished(true);
        }
    };

    const submitReview = () => {
        if (rating === 0) {
            alert("Te rugăm să acorzi un rating înainte de a trimite.");
            return;
        }
        setIsReviewed(true);
    };

    const cQ = questions[currentQuestionIndex];

    return (
        <div className="quiz-container">
            <h2 className="text-center mb-2 brand-font">🧠 Testează-ți Cunoștințele!</h2>
            <div className="quiz-card">
                
                {!isFinished ? (
                   <>
                       <div className="quiz-progress-indicator" style={{textAlign: 'right', color: '#888', marginBottom: '1rem', fontSize: '0.9rem', borderBottom: '1px solid #333', paddingBottom: '0.5rem'}}>
                           Întrebarea {currentQuestionIndex + 1} din {questions.length}
                       </div>
                       <p className="quiz-question">{cQ.intrebare}</p>
                       
                       <div className="quiz-options">
                           {cQ.variante.map((varText, idx) => (
                               <label key={idx} className={`quiz-option-label ${raspunsSelectat === idx ? 'selected' : ''}`}>
                                   <input
                                       type="radio"
                                       name="quiz"
                                       value={idx}
                                       checked={raspunsSelectat === idx}
                                       onChange={() => setRaspunsSelectat(idx)}
                                       className="quiz-option-input"
                                   />
                                   {varText}
                               </label>
                           ))}
                       </div>

                       <button className="btn-quiz-submit" onClick={urmatoareaIntrebare} disabled={raspunsSelectat === null}>
                           {currentQuestionIndex < questions.length - 1 ? "Următoarea Întrebare" : "Finalizează Testul"}
                       </button>
                   </>
                ) : (
                   <div className="quiz-result-correct">
                       <h3 style={{color: 'var(--primary-color)'}}>🏁 Test Finalizat!</h3>
                       <p style={{fontSize: '1.2rem', margin: '1rem 0'}}>Scorul tău este: <strong style={{color: '#2ecc71', fontSize: '1.5rem'}}>{score} / {questions.length}</strong> răspunsuri corecte.</p>
                       
                       {!isReviewed ? (
                           <div className="rating-form mt-2" style={{borderTop: '1px dashed #555', paddingTop: '1.5rem', textAlign: 'left'}}>
                               <h4 className="brand-font" style={{color: 'var(--text-main)', marginBottom: '0.5rem'}}>Contribuie la Arhivă (Recenzie Opțională)</h4>
                               <p style={{color: '#888', fontSize: '0.9rem', marginBottom: '1rem'}}>Cum ți s-a părut materialul prezentat (Lecție + Test)?</p>
                               
                               <div style={{display: 'flex', gap: '0.5rem', margin: '0.5rem 0', cursor: 'pointer'}}>
                                   {[1, 2, 3, 4, 5].map(star => (
                                       <span key={star} onClick={() => setRating(star)} style={{fontSize: '2rem', color: star <= rating ? 'var(--primary-color)' : '#333'}}>★</span>
                                   ))}
                               </div>
                               <textarea 
                                   rows="3" 
                                   placeholder="Scrie o scurtă părere..." 
                                   value={comment} 
                                   onChange={e => setComment(e.target.value)} 
                                   style={{width:'100%', padding:'0.8rem', backgroundColor:'#0a0a0a', color:'#ccc', border:'1px solid #333', borderRadius:'6px', resize: 'vertical', maxHeight: '150px'}}
                               />
                               <div style={{display: 'flex', gap: '1rem', marginTop: '1rem'}}>
                                   <button onClick={submitReview} style={{backgroundColor: 'var(--primary-color)', color: '#111'}}>Lasă Recenzia</button>
                                   <Link to="/lessons"><button style={{backgroundColor: 'transparent', border: '1px solid #555', color: '#aaa'}}>Întoarcere la Rafturi</button></Link>
                               </div>
                           </div>
                       ) : (
                           <div className="mt-2 text-center" style={{backgroundColor: 'rgba(46, 204, 113, 0.1)', border: '1px solid #2ecc71', padding: '1.5rem', borderRadius: '8px'}}>
                               <h4 style={{color: '#2ecc71', marginBottom: '0.5rem'}}>Răspuns Înregistrat</h4>
                               <p style={{color: '#aaa'}}>Recenzia ta a fost salvată temporar (vizibilitate demonstrativă). Îți mulțumim pentru contribuție!</p>
                               <Link to="/lessons"><button className="mt-1" style={{backgroundColor: '#2ecc71', color: '#111'}}>Înapoi la Rafturi</button></Link>
                           </div>
                       )}
                   </div>
                )}
            </div>
        </div>
    );
}

export default Quiz;
