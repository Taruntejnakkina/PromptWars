const API_KEY = import.meta.env.VITE_SEARCH_API_KEY;
const SEARCH_CX = import.meta.env.VITE_SEARCH_CX;

export interface SearchResult {
  title: string;
  link: string;
  snippet: string;
}

/**
 * Cross-references claims using Google Custom Search API.
 */
export const crossReferenceFacts = async (query: string): Promise<SearchResult[]> => {
  if (!API_KEY || !SEARCH_CX) {
    console.warn("Search API credentials missing. Skipping cross-referencing.");
    return [];
  }

  const url = `https://www.googleapis.com/customsearch/v1?key=${API_KEY}&cx=${SEARCH_CX}&q=${encodeURIComponent(query)}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!data.items) return [];

    return data.items.map((item: any) => ({
      title: item.title,
      link: item.link,
      snippet: item.snippet,
    }));
  } catch (error) {
    console.error("Search API Error:", error);
    return [];
  }
};
