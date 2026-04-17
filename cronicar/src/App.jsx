import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

//paginile
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import LessonList from './pages/LessonList';
import LessonDetail from './pages/LessonDetail';
import Quiz from './pages/Quiz';
import Profile from './pages/Profile';
import AdminUsers from './pages/AdminUsers';
import AdminLessons from './pages/AdminLessons';
import ProfessorDashboard from './pages/ProfessorDashboard';
import Contact from './pages/Contact';

function App() {

  return (
    <Router>
      <div className="container">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/lessons" element={<LessonList />} />
            <Route path="/lesson/:id" element={<LessonDetail />} />
            <Route path="/lesson/:id/quiz" element={<Quiz />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/lessons" element={<AdminLessons />} />
            <Route path="/profesor" element={<ProfessorDashboard />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
