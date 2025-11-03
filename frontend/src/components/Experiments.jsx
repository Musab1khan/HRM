import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import './Experiments.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

function Experiments() {
  const { t } = useTranslation();
  const [experiments, setExperiments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newExperiment, setNewExperiment] = useState({
    name: '',
    puzzle_type: 'sudoku',
    description: ''
  });

  useEffect(() => {
    fetchExperiments();
  }, []);

  const fetchExperiments = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/v1/experiments`);
      setExperiments(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching experiments:', error);
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/v1/experiments`, newExperiment);
      setShowModal(false);
      setNewExperiment({ name: '', puzzle_type: 'sudoku', description: '' });
      fetchExperiments();
    } catch (error) {
      console.error('Error creating experiment:', error);
    }
  };

  if (loading) {
    return <div className="loading">{t('loading')}</div>;
  }

  return (
    <div className="experiments">
      <div className="experiments-header">
        <h1>{t('experimentsTitle')}</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          {t('createExperiment')}
        </button>
      </div>

      <div className="experiments-grid">
        {experiments.length === 0 ? (
          <p className="no-data">{t('noData')}</p>
        ) : (
          experiments.map((exp) => (
            <div key={exp.id} className="experiment-card">
              <h3>{exp.name}</h3>
              <p className="exp-type">{t(exp.puzzle_type)}</p>
              <p className="exp-status">
                <span className={`status-badge status-${exp.status}`}>
                  {t(exp.status)}
                </span>
              </p>
              <p className="exp-date">{new Date(exp.created_at).toLocaleDateString()}</p>
              <div className="exp-actions">
                <button className="btn btn-small">{t('view')}</button>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{t('createExperiment')}</h2>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label>{t('experimentName')}</label>
                <input
                  type="text"
                  value={newExperiment.name}
                  onChange={(e) => setNewExperiment({...newExperiment, name: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>{t('puzzleType')}</label>
                <select
                  value={newExperiment.puzzle_type}
                  onChange={(e) => setNewExperiment({...newExperiment, puzzle_type: e.target.value})}
                >
                  <option value="sudoku">{t('sudoku')}</option>
                  <option value="maze">{t('maze')}</option>
                  <option value="arc">{t('arc')}</option>
                </select>
              </div>
              <div className="form-group">
                <label>{t('description')}</label>
                <textarea
                  value={newExperiment.description}
                  onChange={(e) => setNewExperiment({...newExperiment, description: e.target.value})}
                  rows="3"
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  {t('cancel')}
                </button>
                <button type="submit" className="btn btn-primary">
                  {t('submit')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Experiments;
