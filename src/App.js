import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Services from './components/Services';
import Menu from './components/Menu';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import VisitForm from './components/VisitForm';
import AdminPanel from './components/AdminPanel';
import Login from './components/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';
// import { useState } from 'react';
import './App.css';
function App() {
  //  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router basename="/dental-clinic-last-changes">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <Services />
              <Menu />
              <Testimonials />
              <Contact />
              <Footer />
            </>
          }
        />
        <Route path="/book" element={<VisitForm />} />
        <Route path="/login" element={<Login onLogin={() => {}} />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminPanel />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;