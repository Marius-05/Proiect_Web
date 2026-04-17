import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Admin.css';

function AdminUsers() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      navigate('/login');
      return;
    }
    const user = JSON.parse(userStr);
    if (user.role !== 'admin') {
      alert('Acces respins! Doar administratorii pot accesa această pagină.');
      navigate('/');
      return;
    }

    incarcaUseri();
  }, [navigate]);

  const incarcaUseri = () => {
      fetch('/data/users.json')
        .then(res => res.json())
        .then(data => {
            setUsers(data);
            setIsLoading(false);
        })
        .catch(err => {
            console.error(err);
            setIsLoading(false);
        });
  };

  const handleMockupActiune = (actiune) => {
      alert(`Acțiune ("${actiune}") înregistrată cu succes vizual! Într-un mediu static HTML/JSON fără server Backend, această comandă nu persistă reîncărcarea paginii.`);
  };

  const filteredUsers = users.filter(u => {
    const matchSearch = (u.nume && u.nume.toLowerCase().includes(searchTerm.toLowerCase())) || 
                        (u.email && u.email.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  return (
    <div>
      <h2 className="table-header brand-font text-center">⚙️ Panou Administrare - Gestiune Utilizatori</h2>
      
      <div className="admin-filter-bar">
         <input 
            type="text" 
            placeholder="🔍 Caută după Nume sau Email..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="admin-search-input"
         />
         <select 
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="admin-role-select"
         >
            <option value="all">Filtrează după Rol (Toate)</option>
            <option value="admin">Doar Administratori</option>
            <option value="profesor">Doar Profesori</option>
            <option value="normal">Doar Studenți</option>
         </select>
      </div>

      <div className="admin-table-container">
        <table>
          <thead>
            <tr>
              <th>Nume Cont</th>
              <th>Email</th>
              <th>Rol Identitate</th>
              <th>Acțiuni Gestiune</th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan="4" className="text-center" style={{color: 'var(--primary-color)'}}>Se încarcă baza de date...</td></tr>}
            {!isLoading && filteredUsers.length === 0 && <tr><td colSpan="4" className="text-center" style={{color: '#888'}}>Nu s-au găsit utilizatori care să corespundă criteriilor de căutare.</td></tr>}
            {!isLoading && filteredUsers.map((u, idx) => (
              <tr key={idx}>
                <td style={{fontWeight: '500'}}>{u.nume}</td>
                <td style={{color: '#aaa'}}>{u.email}</td>
                <td>
                  <select 
                    value={u.role} 
                    onChange={(e) => handleMockupActiune(`Schimbare Rol în: ${e.target.value.toUpperCase()}`)}
                    style={{backgroundColor: '#181818', color: u.role === 'admin' ? '#e74c3c' : (u.role === 'profesor' ? '#3498db' : '#2ecc71'), border: '1px solid #444', padding: '0.5rem', borderRadius: '4px', fontWeight: 'bold', outline: 'none', cursor: 'pointer'}}
                  >
                     <option value="admin">ADMIN</option>
                     <option value="profesor">PROFESOR</option>
                     <option value="normal">STUDENT</option>
                  </select>
                </td>
                <td>
                  {u.role !== 'admin' ? (
                    <button onClick={() => handleMockupActiune('Șterge Cont Utilizator')} className="btn-delete" title="Șterge Cont" style={{padding: '0.6rem 0.8rem', minWidth: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto'}}>
                      🗑️
                    </button>
                  ) : (
                      <span style={{color: '#555'}}>-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="btn-back-wrap text-center mt-2">
        <Link to="/admin/lessons"><button className="btn-back mt-2" style={{margin:'0 auto'}}>Mergi la Gestiune Lecții</button></Link>
      </div>
    </div>
  );
}

export default AdminUsers;
