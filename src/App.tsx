import { useAnalyzer } from './hooks/useAnalyzer';
import AnalyzerForm from './components/AnalyzerForm/AnalyzerForm';
import AnalysisResults from './components/AnalysisResults/AnalysisResults';
import './App.css';

function App() {
  const { analyze, loading, error, result, references } = useAnalyzer();

  return (
    <div className="app-container">
      <header>
        <h1>Fake News Analyzer</h1>
        <p className="subtitle">Gemini-powered credibility verification service</p>
      </header>

      <main>
        <section className="analyzer-section" aria-label="Analysis Input">
          <AnalyzerForm onAnalyze={analyze} isLoading={loading} />
        </section>

        {error && (
          <div className="error-message" role="alert">
            <span className="error-icon" aria-hidden="true">⚠️</span>
            <p>{error}</p>
          </div>
        )}

        {loading && !result && (
          <div className="loading-state">
            <div className="pulse-loader" aria-hidden="true"></div>
            <p>Scanning news databases and analyzing credibility...</p>
          </div>
        )}

        <section className="results-section" aria-label="Analysis Results">
          <AnalysisResults result={result} references={references} />
        </section>
      </main>

      <footer>
        <p>&copy; {new Date().getFullYear()} Fake News Analyzer. Powered by Google Gemini & Custom Search.</p>
      </footer>
    </div>
  );
}

export default App;
