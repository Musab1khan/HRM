import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import './Inference.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

function Inference() {
  const { t } = useTranslation();
  const [puzzleType, setPuzzleType] = useState('sudoku');
  const [puzzleFile, setPuzzleFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    setPuzzleFile(e.target.files[0]);
  };

  const handleInference = async (e) => {
    e.preventDefault();

    if (!puzzleFile) {
      alert('Please upload a puzzle file');
      return;
    }

    setLoading(true);
    try {
      // Upload puzzle file
      const formData = new FormData();
      formData.append('file', puzzleFile);

      const uploadResponse = await axios.post(`${API_URL}/api/v1/upload-puzzle`, formData);

      // Run inference
      const inferenceResponse = await axios.post(`${API_URL}/api/v1/inference`, {
        puzzle_type: puzzleType,
        puzzle_data: uploadResponse.data.puzzle_data,
        language: 'en'
      });

      setResult(inferenceResponse.data);
    } catch (error) {
      console.error('Error running inference:', error);
      setResult({
        success: false,
        error: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="inference">
      <h1>{t('inferenceTitle')}</h1>

      <div className="inference-container">
        <form className="inference-form" onSubmit={handleInference}>
          <div className="form-group">
            <label>{t('selectPuzzleType')}</label>
            <select value={puzzleType} onChange={(e) => setPuzzleType(e.target.value)}>
              <option value="sudoku">{t('sudoku')}</option>
              <option value="maze">{t('maze')}</option>
              <option value="arc">{t('arc')}</option>
            </select>
          </div>

          <div className="form-group">
            <label>{t('uploadPuzzle')}</label>
            <input
              type="file"
              accept=".json"
              onChange={handleFileChange}
              required
            />
            {puzzleFile && <p className="file-name">{puzzleFile.name}</p>}
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? t('loading') : t('runInference')}
          </button>
        </form>

        {result && (
          <div className={`result-panel ${result.success ? 'success' : 'error'}`}>
            <h2>{result.success ? t('solution') : t('error')}</h2>

            {result.success ? (
              <>
                <div className="result-info">
                  <div className="info-item">
                    <span className="label">{t('confidence')}:</span>
                    <span className="value">{(result.confidence * 100).toFixed(1)}%</span>
                  </div>
                  <div className="info-item">
                    <span className="label">{t('steps')}:</span>
                    <span className="value">{result.steps}</span>
                  </div>
                </div>
                <div className="solution-data">
                  <pre>{JSON.stringify(result.solution, null, 2)}</pre>
                </div>
              </>
            ) : (
              <p className="error-message">{result.error}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Inference;
