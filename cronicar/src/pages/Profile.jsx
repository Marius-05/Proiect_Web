import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

function Profile() {
  const [user, setUser] = useState(null);
  const [parolaNoua, setParolaNoua] = useState('');
  const [mesaj, setMesaj] = useState('');
  const [profLessons, setProfLessons] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [isLoadingProfStat, setIsLoadingProfStat] = useState(false);
  const [showAvatarInput, setShowAvatarInput] = useState(false);
  const [newAvatarUrl, setNewAvatarUrl] = useState('');
  
  const [isEditingInfo, setIsEditingInfo] = useState(false);
  const [tempNume, setTempNume] = useState('');
  const [tempEmail, setTempEmail] = useState('');

  //portofel virtual
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPack, setSelectedPack] = useState(null);
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  
  const navigate = useNavigate();

  useEffect(() => {
    const userStr = localStorage.getItem('user'); 
    if (userStr) {
      const u = JSON.parse(userStr);
      setUser(u);
      
      //prelucram mereu fisierul de utilizatori pentru a putea face verificarea de unicitate a emailului
      fetch('/data/users.json').then(res=>res.json()).then(data => setAllUsers(data)).catch(console.error);

      if (u.role === 'profesor' || u.role === 'admin') {
          setIsLoadingProfStat(true);
          fetch('/data/lessons.json')
            .then(res=>res.json())
            .then(lessonsData => {
                const myLessons = lessonsData.filter(l => l.autor === u.email);
                setProfLessons(myLessons);
                setIsLoadingProfStat(false);
            })
            .catch(err => {
                console.error(err);
                setIsLoadingProfStat(false);
            });
      }
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const changePassword = (e) => {
    e.preventDefault();
    setMesaj('Parola a fost schimbată cu succes! (Funcționalitate statică: Datele nu se persista definitiv în absența unui Backend).');
    setParolaNoua('');
    setTimeout(() => setMesaj(''), 5000);
  };

  const handleAvatarChange = (e) => {
    e.preventDefault();
    if(newAvatarUrl.trim() !== '') {
        const updatedUser = { ...user, avatar: newAvatarUrl };
        setUser(updatedUser);
        setShowAvatarInput(false);
        setNewAvatarUrl('');
        setMesaj('Efect vizual activ! Fotografia este afișată doar pentru sesiunea curentă.');
        setTimeout(() => setMesaj(''), 5000);
    }
  };

  const handleInfoChange = (e) => {
    e.preventDefault();
    
    //verificam daca noul email exista deja la altcineva
    if (tempEmail && tempEmail.trim().toLowerCase() !== user.email.toLowerCase()) {
        const existDeja = allUsers.find(u => u.email.toLowerCase() === tempEmail.trim().toLowerCase());
        if (existDeja) {
            setMesaj('🔴 Eroare: Acest email aparține deja altui cont din aplicație!');
            setTimeout(() => setMesaj(''), 5000);
            return; //oprim procesul de salvare
        }
    }

    const updatedUser = { ...user, nume: tempNume || user.nume, email: tempEmail || user.email };
    setUser(updatedUser);
    setIsEditingInfo(false);
    setMesaj('Datele profilului au fost schimbate temporar (Efect demonstrativ)!');
    setTimeout(() => setMesaj(''), 5000);
  };

  const handleFileUpload = (e) => {
      const file = e.target.files[0];
      if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
              const base64String = reader.result;
              const updatedUser = { ...user, avatar: base64String };
              setUser(updatedUser);
              setShowAvatarInput(false);
              setMesaj('Fotografie locală convertită și afișată doar temporar (Până la refresh).');
              setTimeout(() => setMesaj(''), 5000);
          };
          reader.readAsDataURL(file);
      }
  };

  const handlePaymentSubmit = (e) => {
      e.preventDefault();
      if(cardNumber.length < 16 || cardCVV.length < 3) {
          alert('Date card invalide (Mod Demo). Vă rugăm verificați câmpurile!');
          return;
      }
      
      const monedeActuale = user.monezi ? parseInt(user.monezi) : 0;
      const updatedUser = { ...user, monezi: monedeActuale + selectedPack.amount };
      setUser(updatedUser);
      
      setShowPaymentModal(false);
      setCardName(''); setCardNumber(''); setCardExp(''); setCardCVV('');
      setSelectedPack(null);
      
      setMesaj(`Plată Procesată! Ai primit ${selectedPack.amount} Monezi.`);
      setTimeout(() => setMesaj(''), 5000);
  };

  const logout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  //FETCH DIN CONT
  const istoricTeste = user?.istoricTeste || [];
  const punctajPrezent = user?.puncte || 0;

  const getStudentCountForLesson = (titluLec) => {
      let count = 0;
      allUsers.forEach(u => {
          if (u.role === 'normal' && u.istoricTeste) {
              const gasit = u.istoricTeste.find(t => t.lectie === titluLec);
              if (gasit) count++;
          }
      });
      return count;
  };

  //setul de 5 Medalii/Achievements bazat pe puncte
  const toateInsignele = [
    { title: "Învățăcel", icon: "📝", pointsReq: 10 },
    { title: "Cronicar Începător", icon: "📜", pointsReq: 25 },
    { title: "Arhivar Sârguincios", icon: "📚", pointsReq: 50 },
    { title: "Explorator Nobil", icon: "🌍", pointsReq: 100 },
    { title: "Maestru al Trecutului", icon: "🏆", pointsReq: 150 }
  ];

  if (!user) return null;

  return (
    <div className="profile-container">
      {mesaj && <div className="success-banner">{mesaj}</div>}
      
      <div className="profile-wrapper">
        {/* SIDEBAR PROFIL (INFO GENERAL) */}
        <div className="profile-sidebar">
           
           <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '1.5rem', width: '100%'}}>
               <div 
                   className="profile-avatar-placeholder" 
                   style={user.avatar ? { backgroundImage: `url(${user.avatar})`, backgroundSize: 'cover', backgroundPosition: 'center', color: 'transparent', border: '3px solid var(--primary-color)' } : {}}
               >
                 {!user.avatar && user.nume.charAt(0).toUpperCase()}
               </div>
               
               <button onClick={() => setShowAvatarInput(!showAvatarInput)} style={{marginTop: '0.8rem', padding: '0.4rem 0.8rem', fontSize: '0.85rem', backgroundColor: 'transparent', border: '1px dashed #555', color: '#ccc', borderRadius: '4px', cursor: 'pointer', transition: 'all 0.3s'}}>
                   ✏️ Schimbă Poza
               </button>

               {showAvatarInput && (
                 <form onSubmit={handleAvatarChange} style={{display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem', width: '100%'}}>
                    <input 
                        type="url" 
                        placeholder="Link URL Imagine (ex: https://...)" 
                        value={newAvatarUrl} 
                        onChange={e => setNewAvatarUrl(e.target.value)} 
                        style={{padding: '0.6rem', fontSize: '0.85rem', borderRadius: '4px', border: '1px solid #444', backgroundColor: '#111', color: '#eee'}} 
                    />
                    <button type="submit" style={{padding: '0.5rem', fontSize: '0.85rem', backgroundColor: 'var(--primary-color)', color: '#111', fontWeight: 'bold'}}>Aplică din Link</button>
                    
                    <div style={{display: 'flex', alignItems: 'center', margin: '0.5rem 0', color: '#555', fontSize: '0.75rem'}}>
                        <span style={{flex: 1, height: '1px', backgroundColor: '#333'}}></span>
                        <span style={{margin: '0 0.5rem'}}>SAU ÎNCARCĂ DIN CALCULATOR</span>
                        <span style={{flex: 1, height: '1px', backgroundColor: '#333'}}></span>
                    </div>

                    <label style={{display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0.6rem', border: '1px dashed #555', borderRadius: '4px', cursor: 'pointer', backgroundColor: 'rgba(255,255,255,0.02)'}}>
                        <span style={{fontSize: '0.85rem', color: '#aaa'}}>📂 Alege un fișier din PC...</span>
                        <input type="file" accept="image/*" onChange={handleFileUpload} style={{display: 'none'}} />
                    </label>
                 </form>
               )}
           </div>

           {!isEditingInfo ? (
               <>
                 <h2 className="brand-font" style={{color: 'var(--primary-color)', margin: '0 0 0.5rem 0', textAlign: 'center'}}>{user.nume}</h2>
                 <p style={{color: '#aaa', margin: '0 0 0.5rem 0', textAlign: 'center'}}>{user.email}</p>
                 <button onClick={() => { setIsEditingInfo(true); setTempNume(user.nume); setTempEmail(user.email); }} style={{marginBottom: '1.5rem', backgroundColor: 'transparent', border: 'none', color: '#3498db', fontSize: '0.85rem', cursor: 'pointer', outline: 'none'}}>
                    ✏️ Modifică Datele Contului
                 </button>
               </>
           ) : (
               <form onSubmit={handleInfoChange} style={{display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%', marginBottom: '1.5rem', alignItems: 'center'}}>
                 <input type="text" value={tempNume} onChange={e => setTempNume(e.target.value)} required style={{padding: '0.5rem', borderRadius: '4px', border: '1px solid #444', backgroundColor: '#111', color: '#eee', textAlign: 'center', width: '90%'}} />
                 <input type="email" value={tempEmail} onChange={e => setTempEmail(e.target.value)} required style={{padding: '0.5rem', borderRadius: '4px', border: '1px solid #444', backgroundColor: '#111', color: '#eee', textAlign: 'center', width: '90%'}} />
                 <div style={{display: 'flex', gap: '0.5rem', marginTop: '0.5rem'}}>
                    <button type="submit" style={{padding: '0.4rem 0.8rem', fontSize: '0.85rem', backgroundColor: 'var(--primary-color)', color: '#111', fontWeight: 'bold'}}>Salvează</button>
                    <button type="button" onClick={() => setIsEditingInfo(false)} style={{padding: '0.4rem 0.8rem', fontSize: '0.85rem', backgroundColor: 'transparent', color: '#e74c3c', border: '1px solid #e74c3c'}}>Anulare</button>
                 </div>
               </form>
           )}
           
           <div style={{display: 'flex', justifyContent: 'center', width: '100%'}}>
               <span className={`profile-role-badge ${user.role === 'admin' ? 'role-admin' : user.role === 'profesor' ? 'role-prof' : 'role-normal'}`} style={{marginBottom: '1rem'}}>
                  {user.role === 'normal' ? 'STUDENT' : user.role.toUpperCase()}
               </span>
           </div>

           {/* insigne (badges) doar pentru studenti */}
           {user.role === 'normal' && (
             <div className="profile-badges-container">
               <h3 className="brand-font" style={{fontSize: '1rem', borderBottom: '1px solid #333', paddingBottom: '0.5rem', marginBottom: '0.5rem', width: '100%', textAlign: 'left'}}>
                  🏆 Insignele Tale
               </h3>
               
               <p style={{fontSize: '0.85rem', color: '#ffcc00', margin: '0 0 1rem 0', fontWeight: 'bold'}}>
                  Puncte Totale Câștigate: {punctajPrezent}
               </p>

               <div className="badge-grid" style={{flexWrap: 'wrap'}}>
                  {toateInsignele.map((b, idx) => {
                     const isUnlocked = punctajPrezent >= b.pointsReq;
                     return (
                        <div 
                          key={idx} 
                          className={`badge-item ${!isUnlocked ? 'badge-locked' : ''}`} 
                          title={`${b.title} (Deblocat la ${b.pointsReq} puncte)`}
                        >
                           {b.icon}
                        </div>
                     )
                  })}
               </div>
               <p style={{fontSize:'0.8rem', color:'#666', marginTop:'0.8rem'}}>Susține teste pentru a acumula noi puncte.</p>
             </div>
           )}

           {/* PORTOFEL VIRTUAL (DOAR STUDENTI) */}
           {user.role === 'normal' && (
             <div className="profile-badges-container" style={{marginTop: '1.5rem', padding: '1rem'}}>
                <h3 className="brand-font" style={{fontSize: '1.1rem', borderBottom: '1px solid #333', paddingBottom: '0.5rem', marginBottom: '1rem', width: '100%', textAlign: 'left'}}>
                   💼 Portofel Virtual
                </h3>
                
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#181818', padding: '1rem', borderRadius: '8px', border: '1px solid #333'}}>
                    <div>
                        <p style={{margin: 0, fontSize: '0.8rem', color: '#aaa'}}>Balanță Curentă</p>
                        <h4 style={{margin: 0, color: '#f1c40f', fontSize: '1.5rem'}}>{user.monezi || 0} </h4>
                    </div>
                    <button onClick={() => setShowPaymentModal(true)} style={{backgroundColor: '#e67e22', padding: '0.5rem 1rem', fontSize: '0.85rem', color: '#111', cursor: 'pointer', outline: 'none'}}>Încarcă</button>
                </div>
                <p style={{fontSize:'0.8rem', color:'#666', marginTop:'0.8rem'}}>Folosește monedele pentru a re-susține teste blocate.</p>
             </div>
           )}

           <form onSubmit={changePassword} className="profile-security-form">
              <h3 className="brand-font" style={{color: 'var(--text-main)', fontSize: '1.1rem', marginBottom: '1rem'}}>Schimbă Parola</h3>
              <input 
                type="password" 
                placeholder="Parolă nouă..." 
                value={parolaNoua} 
                onChange={(e) => setParolaNoua(e.target.value)} 
                required 
                className="profile-password-input"
              />
              <button type="submit" className="btn-small">Actualizează</button>
           </form>

           <div style={{display: 'flex', justifyContent: 'center', width: '100%', marginTop: '2.5rem', borderTop: '1px solid #222', paddingTop: '1.5rem'}}>
               <button onClick={logout} className="btn-logout" style={{width: 'auto', padding: '0.4rem 1.5rem', fontSize: '0.9rem', backgroundColor: 'transparent', color: '#e74c3c', border: '1px solid #e74c3c'}}>Deconectare Cont</button>
           </div>
        </div>

        {/* CONTINUT PRINCIPAL (MAIN PANEL) */}
        <div className="profile-main-content">
           
           {user.role === 'profesor' || user.role === 'admin' ? (
              <div className="prof-dashboard-stats animated-fade">
                  <h3 className="brand-font" style={{color: 'var(--text-main)', marginBottom: '1.5rem', borderBottom: '2px solid #222', paddingBottom: '1rem'}}>
                     📊 Situația Lecțiilor Tale Publice
                  </h3>
                  
                  {isLoadingProfStat ? (
                     <p style={{color: 'var(--primary-color)'}}>Se analizează baza de date...</p>
                  ) : profLessons.length === 0 ? (
                     <p style={{color: '#888'}}>Deocamdată nu ai nicio lecție publicată sub acest cont.</p>
                  ) : (
                     <div className="prof-lessons-grid" style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                         {profLessons.map(l => {
                             const ratingCount = l.recenzii ? l.recenzii.length : 0;
                             const sumStars = l.recenzii ? l.recenzii.reduce((acc, r) => acc + r.stele, 0) : 0;
                             const avgStars = ratingCount > 0 ? (sumStars / ratingCount).toFixed(1) : 0;
                             const testedCount = getStudentCountForLesson(l.titlu);
                             
                             return (
                                <div key={l.id} style={{backgroundColor: '#111', padding: '1.5rem', borderRadius: '8px', border: '1px solid #333'}}>
                                   <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
                                       <h4 style={{color: 'var(--primary-color)', fontSize: '1.3rem', margin: 0}}>{l.titlu}</h4>
                                       <span style={{backgroundColor: 'rgba(52, 152, 219, 0.1)', color: '#3498db', padding: '0.4rem 0.8rem', borderRadius: '4px', fontSize: '0.85rem'}}>
                                          📝 Cursanți Testați: <strong>{testedCount}</strong>
                                       </span>
                                   </div>

                                   <div style={{display: 'flex', alignItems: 'center', gap: '0.8rem', color: '#ccc', fontSize: '1rem'}}>
                                      <span style={{color: 'var(--primary-color)', fontSize: '1.2rem'}}>★</span> 
                                      <span><strong>{avgStars > 0 ? `${avgStars} / 5.0` : 'Nicio recenzie'}</strong> ({ratingCount} evaluări)</span>
                                   </div>
                                   
                                   {ratingCount > 0 && (
                                       <div style={{marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px dashed #444'}}>
                                          <p style={{fontSize: '0.85rem', color: '#777', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px'}}>Ultimul Feedback primit:</p>
                                          <div style={{backgroundColor: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '6px', borderLeft: '3px solid var(--primary-color)'}}>
                                              <p style={{fontStyle: 'italic', margin: '0 0 0.5rem 0', color: '#ddd'}}>"{l.recenzii[l.recenzii.length - 1].mesaj}"</p>
                                              <span style={{fontSize: '0.8rem', color: '#888'}}>— {l.recenzii[l.recenzii.length - 1].utilizator}</span>
                                          </div>
                                       </div>
                                   )}
                                </div>
                             );
                         })}
                     </div>
                  )}
              </div>
           ) : (
              // DASHBOARD STUDENT (Istoric)
              <div className="student-dashboard">
                 <div className="dashboard-content mt-2">
                     <div className="history-section animated-fade">
                        <h3 className="brand-font" style={{color: 'var(--text-main)', marginBottom: '1.5rem', borderBottom: '2px solid #222', paddingBottom: '1rem'}}>
                           Istoricul Activității Tale
                        </h3>
                        <div className="history-list">
                           {istoricTeste.length === 0 ? (
                               <p style={{color: '#888'}}>Nu ai susținut încă teste.</p>
                           ) : istoricTeste.map(test => (
                             <div key={test.id} className="history-item" style={{flexDirection: 'column', alignItems: 'flex-start'}}>
                                <div style={{display: 'flex', alignItems: 'center', width: '100%'}}>
                                    <div className="history-icon">{test.icon}</div>
                                    <div className="history-info">
                                       <h4 style={{margin: '0 0 0.3rem 0', color: 'var(--primary-color)'}}>{test.lectie}</h4>
                                       <span style={{fontSize: '0.85rem', color: '#888'}}>Susținut la: {test.data}</span>
                                    </div>
                                    <div className="history-score">
                                       {test.scor}
                                    </div>
                                </div>
                                
                                {test.recenzie && (
                                   <div style={{marginTop: '1rem', padding: '1rem', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '6px', width: '100%', borderLeft: '3px solid var(--primary-color)'}}>
                                      <div style={{color: 'var(--primary-color)', fontSize: '1rem', marginBottom: '0.5rem'}}>
                                          {"★".repeat(test.recenzie.stele) + "☆".repeat(5-test.recenzie.stele)}
                                      </div>
                                      <p style={{fontStyle: 'italic', color: '#ccc', margin: 0, fontSize: '0.9rem'}}>
                                         "{test.recenzie.mesaj}"
                                      </p>
                                   </div>
                                )}
                             </div>
                           ))}
                        </div>
                     </div>
                 </div>
              </div>
           )}

        </div>
      </div>

      {/* MOCK PAYMENT MODAL */}
      {showPaymentModal && (
        <div style={{position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000}}>
           <div style={{backgroundColor: 'var(--card-bg)', border: '1px solid #333', borderRadius: '12px', padding: '2rem', width: '90%', maxWidth: '500px', boxShadow: '0 20px 50px rgba(0,0,0,0.8)', animation: 'fadeInSlide 0.3s ease-out'}}>
              
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #333', paddingBottom: '1rem'}}>
                 <h2 className="brand-font" style={{color: '#f1c40f', margin: 0}}>Magazin Monezi</h2>
                 <button onClick={() => setShowPaymentModal(false)} style={{backgroundColor: 'transparent', color: '#e74c3c', border: 'none', fontSize: '1.5rem', padding: 0, cursor: 'pointer'}}>✕</button>
              </div>

              {!selectedPack ? (
                  <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                      <p style={{color: '#ccc', fontSize: '0.9rem', marginBottom: '0.5rem'}}>Selectează un pachet pe care dorești să-l achiziționezi (Demonstrativ):</p>
                      
                      <div onClick={() => setSelectedPack({amount: 100, price: '4.99 RON'})} style={{padding: '1.5rem', border: '2px solid #555', borderRadius: '8px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: '0.3s'}} onMouseOver={e=>e.currentTarget.style.borderColor='#f1c40f'} onMouseOut={e=>e.currentTarget.style.borderColor='#555'}>
                          <h3 style={{margin: 0, color: '#f1c40f'}}>100 Monezi</h3>
                          <span style={{backgroundColor: '#2ecc71', color: '#111', padding: '0.4rem 0.8rem', borderRadius: '20px', fontWeight: 'bold'}}>4.99 RON</span>
                      </div>
                      
                      <div onClick={() => setSelectedPack({amount: 500, price: '19.99 RON'})} style={{padding: '1.5rem', border: '2px solid #555', borderRadius: '8px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: '0.3s'}} onMouseOver={e=>e.currentTarget.style.borderColor='#f1c40f'} onMouseOut={e=>e.currentTarget.style.borderColor='#555'}>
                          <h3 style={{margin: 0, color: '#f1c40f'}}>500 Monezi<span style={{fontSize: '0.7rem', color: '#e74c3c', verticalAlign: 'top', border: '1px solid #e74c3c', padding: '2px 4px', borderRadius: '4px', marginLeft: '5px'}}>REDUCERE</span></h3>
                          <span style={{backgroundColor: '#2ecc71', color: '#111', padding: '0.4rem 0.8rem', borderRadius: '20px', fontWeight: 'bold'}}>19.99 RON</span>
                      </div>
                  </div>
              ) : (
                  <form onSubmit={handlePaymentSubmit}>
                      <div style={{display: 'flex', alignItems: 'center', gap: '1rem', backgroundColor: 'rgba(241, 196, 15, 0.1)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid rgba(241, 196, 15, 0.3)'}}>
                         <button type="button" onClick={() => setSelectedPack(null)} style={{backgroundColor: 'transparent', color: '#aaa', border: 'none', padding: 0, cursor: 'pointer'}}>← Înapoi</button>
                         <h4 style={{margin: 0, color: '#f1c40f'}}>Pachet {selectedPack.amount} 🪙</h4>
                         <span style={{marginLeft: 'auto', color: '#2ecc71', fontWeight: 'bold'}}>{selectedPack.price}</span>
                      </div>

                      <p style={{color: '#888', fontSize: '0.8rem', marginBottom: '1rem', textAlign: 'center'}}>Conexiune Securizată SSL (Mock Frontend)</p>

                      <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                         <input type="text" placeholder="Numele Titularului de Card (Ex: JOHN DOE)" value={cardName} onChange={e=>setCardName(e.target.value)} required style={{padding: '1rem', backgroundColor: '#111', border: '1px solid #444', color: '#eee', borderRadius: '6px'}} />
                         <input type="text" placeholder="Numărul Cardului (16 cifre)" maxLength="16" value={cardNumber} onChange={e=>setCardNumber(e.target.value.replace(/\D/g, ''))} required style={{padding: '1rem', backgroundColor: '#111', border: '1px solid #444', color: '#eee', borderRadius: '6px', letterSpacing: '2px'}} />
                         
                         <div style={{display: 'flex', gap: '1rem'}}>
                            <input type="text" placeholder="Lună/An Expirare (MM/YY)" maxLength="5" value={cardExp} onChange={e=>setCardExp(e.target.value)} required style={{flex: 1, padding: '1rem', backgroundColor: '#111', border: '1px solid #444', color: '#eee', borderRadius: '6px'}} />
                            <input type="text" placeholder="Cod Securitate (CVV)" maxLength="3" value={cardCVV} onChange={e=>setCardCVV(e.target.value.replace(/\D/g, ''))} required style={{flex: 1, padding: '1rem', backgroundColor: '#111', border: '1px solid #444', color: '#eee', borderRadius: '6px'}} />
                         </div>
                      </div>

                      <button type="submit" style={{width: '100%', marginTop: '2rem', padding: '1.2rem', backgroundColor: '#2ecc71', color: '#111', fontSize: '1.1rem', fontWeight: 'bold', transition: 'all 0.3s'}} onMouseOver={e=>e.currentTarget.style.backgroundColor='#27ae60'} onMouseOut={e=>e.currentTarget.style.backgroundColor='#2ecc71'}>
                          💳 Plătește Sigur {selectedPack.price}
                      </button>
                  </form>
              )}
           </div>
        </div>
      )}

    </div>
  );
}

export default Profile;
