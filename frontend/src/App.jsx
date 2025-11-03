import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './i18n';
import Home from './components/Home';
import Experiments from './components/Experiments';
import Inference from './components/Inference';
import About from './components/About';
import './App.css';

function App() {
  const { t, i18n } = useTranslation();
  const [currentLang, setCurrentLang] = useState('en');

  const toggleLanguage = () => {
    const newLang = currentLang === 'en' ? 'ur' : 'en';
    setCurrentLang(newLang);
    i18n.changeLanguage(newLang);
    document.dir = newLang === 'ur' ? 'rtl' : 'ltr';
  };

  return (
    <Router>
      <div className="app" dir={currentLang === 'ur' ? 'rtl' : 'ltr'}>
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              HRM
            </Link>
            <ul className="nav-menu">
              <li><Link to="/" className="nav-link">{t('home')}</Link></li>
              <li><Link to="/experiments" className="nav-link">{t('experiments')}</Link></li>
              <li><Link to="/inference" className="nav-link">{t('inference')}</Link></li>
              <li><Link to="/about" className="nav-link">{t('about')}</Link></li>
              <li>
                <button onClick={toggleLanguage} className="lang-toggle">
                  {currentLang === 'en' ? 'اردو' : 'English'}
                </button>
              </li>
            </ul>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/experiments" element={<Experiments />} />
            <Route path="/inference" element={<Inference />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>&copy; 2025 Hierarchical Reasoning Model. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
