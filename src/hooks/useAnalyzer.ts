import { useState, useCallback, useRef } from 'react';
import { analyzeTextWithGemini, AnalysisResult } from '../services/gemini';
import { crossReferenceFacts, SearchResult } from '../services/search';

interface UseAnalyzerReturn {
  analyze: (text: string) => Promise<void>;
  loading: boolean;
  error: string | null;
  result: AnalysisResult | null;
  references: SearchResult[];
}

export const useAnalyzer = (): UseAnalyzerReturn => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [references, setReferences] = useState<SearchResult[]>([]);

  // Efficiency: Cache results to avoid redundant API calls and save quota
  const cache = useRef<Record<string, { result: AnalysisResult; references: SearchResult[] }>>({});

  const analyze = useCallback(async (text: string) => {
    const trimmedText = text.trim();
    if (!trimmedText) return;

    if (cache.current[trimmedText]) {
      setResult(cache.current[trimmedText].result);
      setReferences(cache.current[trimmedText].references);
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);
    setReferences([]);

    try {
      // Step 1: Analyze text with Gemini
      const analysis = await analyzeTextWithGemini(text);
      setResult(analysis);

      // Step 2: If there are key claims, cross-reference them
      if (analysis.keyClaims && analysis.keyClaims.length > 0) {
        // Just use the first few claims for search to avoid overwhelming
        const topClaims = analysis.keyClaims.slice(0, 2).join(' ');
        const searchResults = await crossReferenceFacts(topClaims);
        setReferences(searchResults);
        // Store in cache
        cache.current[trimmedText] = { result: analysis, references: searchResults };
      } else {
        cache.current[trimmedText] = { result: analysis, references: [] };
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred during analysis.');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    analyze,
    loading,
    error,
    result,
    references
  };
};
