import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  const { t } = useTranslation();

  return (
    <div className="home">
      <div className="hero">
        <h1 className="hero-title">{t('appTitle')}</h1>
        <p className="hero-subtitle">{t('appDescription')}</p>
        <div className="hero-buttons">
          <Link to="/inference" className="btn btn-primary">{t('getStarted')}</Link>
          <Link to="/about" className="btn btn-secondary">{t('learnMore')}</Link>
        </div>
      </div>

      <div className="features">
        <h2 className="section-title">{t('features')}</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🧩</div>
            <h3>{t('feature1Title')}</h3>
            <p>{t('feature1Desc')}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🗺️</div>
            <h3>{t('feature2Title')}</h3>
            <p>{t('feature2Desc')}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🧠</div>
            <h3>{t('feature3Title')}</h3>
            <p>{t('feature3Desc')}</p>
          </div>
        </div>
      </div>

      <div className="stats">
        <div className="stat-item">
          <div className="stat-value">27M</div>
          <div className="stat-label">Parameters</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">1000</div>
          <div className="stat-label">Training Samples</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">~100%</div>
          <div className="stat-label">Accuracy</div>
        </div>
      </div>
    </div>
  );
}

export default Home;
