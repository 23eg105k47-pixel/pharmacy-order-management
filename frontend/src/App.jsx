import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import EmployeeDashboard from './components/EmployeeDashboard';
import PrintBill from './components/PrintBill';
import './index.css';

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="app-container">
        {user && (
          <header>
            <h1>RxPharmacy Management</h1>
            <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
              <span>Welcome, {user.username} ({user.role})</span>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>
          </header>
        )}
        <main>
          <Routes>
            <Route path="/" element={
              !user ? <Login onLogin={handleLogin} /> : 
              user.role === 'ADMIN' ? <Navigate to="/admin" /> : <Navigate to="/employee" />
            } />
            <Route path="/admin" element={
              user && user.role === 'ADMIN' ? <AdminDashboard /> : <Navigate to="/" />
            } />
            <Route path="/employee" element={
              user && user.role === 'EMPLOYEE' ? <EmployeeDashboard user={user} /> : <Navigate to="/" />
            } />
            <Route path="/print-bill/:id" element={
              user ? <PrintBill /> : <Navigate to="/" />
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
