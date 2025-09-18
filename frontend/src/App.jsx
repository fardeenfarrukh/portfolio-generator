import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Preview from './pages/Preview';
import './App.css';
import { useState, useEffect } from 'react';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Load saved preference on mount
  useEffect(() => {
    const saved = localStorage.getItem('darkMode') === 'true';
    setDarkMode(saved);
  }, []);

  // Dynamically load/unload dark_mode.css
  useEffect(() => {
    const linkId = 'dark-mode-style';
    let linkTag = document.getElementById(linkId);

    if (darkMode) {
      if (!linkTag) {
        linkTag = document.createElement('link');
        linkTag.id = linkId;
        linkTag.rel = 'stylesheet';
        linkTag.href = '/src/dark_mode.css'; // Adjust path if needed
        document.head.appendChild(linkTag);
      }
    } else {
      if (linkTag) {
        linkTag.remove();
      }
    }

    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  return (
    <>
      <button
        className="toggle-btn"
        onClick={() => setDarkMode(!darkMode)}
        style={{
          position: 'fixed',
          top: '1rem',
          right: '1rem',
          zIndex: 1000,
          background: 'var(--accent, #0077cc)',
          color: '#fff',
          border: 'none',
          padding: '0.6rem 1rem',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        {darkMode ? '🌙 Dark Mode On' : '☀️ Light Mode On'}
      </button>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/preview" element={<Preview />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
