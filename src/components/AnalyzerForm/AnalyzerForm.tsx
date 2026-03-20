import React, { useState } from 'react';
import './AnalyzerForm.css';

interface AnalyzerFormProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

const AnalyzerForm: React.FC<AnalyzerFormProps> = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onAnalyze(text);
    }
  };

  return (
    <form className="analyzer-form" onSubmit={handleSubmit} aria-label="News analysis form">
      <div className="input-group">
        <label htmlFor="news-input" className="visually-hidden">Paste news article or review text here</label>
        <textarea
          id="news-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste news article, review, or claim here for AI verification..."
          required
          aria-required="true"
          disabled={isLoading}
          rows={6}
        />
      </div>
      <button 
        type="submit" 
        className={`submit-btn ${isLoading ? 'loading' : ''}`}
        disabled={isLoading || !text.trim()}
        aria-busy={isLoading}
      >
        {isLoading ? (
          <span className="btn-content">
            <span className="spinner" aria-hidden="true"></span>
            Analyzing...
          </span>
        ) : (
          "Verify Credibility"
        )}
      </button>
    </form>
  );
};

export default AnalyzerForm;
