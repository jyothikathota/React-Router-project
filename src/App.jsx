import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./Home";
import Courses from "./Courses";
import Contact from "./Contact";
import "./App.css"; // We'll define styles here

function App() {
  return (
    <div className="app-container">
      <header className="header">
        <h1 className="logo">EduPortal</h1>
        <nav className="nav">
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/courses" className="nav-link">Courses</NavLink>
          <NavLink to="/contact" className="nav-link">Contact</NavLink>
        </nav>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>&copy; 2025 EduPortal. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
