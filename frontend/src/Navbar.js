// frontend/src/Navbar.js
import React from 'react';
import { NavLink } from 'react-router-dom'; // On utilise NavLink pour un style actif

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-logo">➕ SmartCabinet</NavLink>
      <div className="navbar-links">
        <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Agenda</NavLink>
        <NavLink to="/patients" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Patients</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;