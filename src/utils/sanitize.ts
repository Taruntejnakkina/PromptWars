import DOMPurify from 'dompurify';

/**
 * Sanitizes input text to prevent XSS attacks.
 * Especially important if we ever render user content back or if Gemini returns HTML.
 */
export const sanitizeInput = (text: string): string => {
  if (!text) return '';
  return DOMPurify.sanitize(text.trim());
};

/**
 * Validates if the input is a valid URL.
 */
export const isValidUrl = (text: string): boolean => {
  try {
    new URL(text);
    return true;
  } catch (_) {
    return false;
  }
};
