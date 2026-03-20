import React from 'react';
import { AnalysisResult } from '../../services/gemini';
import { SearchResult } from '../../services/search';
import './AnalysisResults.css';

interface AnalysisResultsProps {
  result: AnalysisResult | null;
  references: SearchResult[];
}

const AnalysisResults: React.FC<AnalysisResultsProps> = ({ result, references }) => {
  if (!result) return null;

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'var(--success)';
    if (score >= 40) return 'var(--warning)';
    return 'var(--danger)';
  };

  return (
    <div className="analysis-results" aria-live="polite">
      <header className="results-header">
        <div className="score-circle" style={{ borderColor: getScoreColor(result.score) }}>
          <span className="score-value">{result.score}%</span>
          <span className="score-label">Credibility</span>
        </div>
        <div className="verdict-banner">
          <h2 style={{ color: getScoreColor(result.score) }}>Verdict: {result.verdict}</h2>
          <p className="confidence">Reflects {result.confidenceScore}% AI Confidence</p>
        </div>
      </header>

      <section className="explanation">
        <h3>Reasoning</h3>
        <p>{result.explanation}</p>
      </section>

      <div className="details-grid">
        <section className="claims">
          <h3>Key Claims Identified</h3>
          <ul>
            {result.keyClaims.map((claim, idx) => (
              <li key={idx}>{claim}</li>
            ))}
          </ul>
        </section>

        <section className="fallacies">
          <h3>Potential Fallacies</h3>
          <ul>
            {result.logicalFallacies.length > 0 ? (
              result.logicalFallacies.map((fallacy, idx) => (
                <li key={idx}>{fallacy}</li>
              ))
            ) : (
              <li>No significant fallacies detected.</li>
            )}
          </ul>
        </section>
      </div>

      {references.length > 0 && (
        <section className="references">
          <h3>Related Sources for Verification</h3>
          <div className="source-list">
            {references.map((ref, idx) => (
              <a href={ref.link} key={idx} target="_blank" rel="noopener noreferrer" className="source-card">
                <h4>{ref.title}</h4>
                <p>{ref.snippet}</p>
                <span className="source-url">Visit source →</span>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default React.memo(AnalysisResults);
