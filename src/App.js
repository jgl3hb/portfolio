// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import About from './components/About';
import Resume from './components/Resume';
import Work from './components/Work';
import Home from './components/Home';

function App() {
  return (
    <Router>
      <div className="app-container mx-auto px-4 sm:px-6 lg:px-8">
        <Navbar />
        <div className="content mt-10 mb-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/work" element={<Work />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/software" element={<Navigate to="/work" replace />} />
            <Route path="/hardware" element={<Navigate to="/work" replace />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
