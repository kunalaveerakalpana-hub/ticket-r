import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SubmitTicket from './pages/SubmitTicket';
import MyTickets from './pages/MyTickets';
import AdminDashboard from './pages/AdminDashboard';
import './styles/main.css';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true); // Add loading state

  useEffect(() => {
    // Check for saved user on app start
    const checkAuth = () => {
      try {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
          const user = JSON.parse(savedUser);
          setCurrentUser(user);
          setIsAdmin(user.isAdmin || false);
          setCurrentPage(user.isAdmin ? 'admin-dashboard' : 'dashboard');
        }
      } catch (error) {
        console.log('No valid user session');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setIsAdmin(false);
    setCurrentPage('login');
  };

  // Show loading while checking auth
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'signup':
        return <Signup setCurrentPage={setCurrentPage} setCurrentUser={setCurrentUser} />;
      case 'login':
        return <Login setCurrentPage={setCurrentPage} setCurrentUser={setCurrentUser} setIsAdmin={setIsAdmin} />;
      case 'dashboard':
        return <Dashboard setCurrentPage={setCurrentPage} currentUser={currentUser} />;
      case 'submit-ticket':
        return <SubmitTicket setCurrentPage={setCurrentPage} currentUser={currentUser} />;
      case 'my-tickets':
        return <MyTickets currentUser={currentUser} />;
      case 'admin-dashboard':
        return <AdminDashboard currentUser={currentUser} />;
      default:
        return <Login setCurrentPage={setCurrentPage} setCurrentUser={setCurrentUser} setIsAdmin={setIsAdmin} />;
    }
  };

  return (
    <div className="App">
     {currentPage !== 'login' && currentPage !== 'signup' ? (
  <Navbar 
    currentPage={currentPage} 
    setCurrentPage={setCurrentPage} 
    onLogout={handleLogout} 
    isAdmin={isAdmin} 
  />
) : (
  <nav className="auth-navbar">
    <div className="nav-brand">TechServe IT HelpDesk</div>
  </nav>
)}

      <div className="container">{renderPage()}</div>
    </div>
  );
}

export default App;
