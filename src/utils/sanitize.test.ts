import { describe, it, expect } from 'vitest';
import { sanitizeInput, isValidUrl } from './sanitize';

describe('Sanitization Utilities', () => {
  it('should trim and return normal text', () => {
    expect(sanitizeInput('  hello world ')).toBe('hello world');
  });

  it('should remove malicious script tags', () => {
    const malicious = '<script>alert(1)</script>hello';
    // DOMPurify removes the script tags
    expect(sanitizeInput(malicious)).toBe('hello');
  });

  it('should remove malicious event handlers', () => {
    const malicious = '<img src="x" onerror="alert(1)">';
    expect(sanitizeInput(malicious)).toBe('<img src="x">');
  });

  it('should handle empty or null inputs gracefully', () => {
    expect(sanitizeInput('')).toBe('');
    expect(sanitizeInput(null as any)).toBe('');
  });
});

describe('URL Validation Utility', () => {
  it('should validate complete URLs', () => {
    expect(isValidUrl('https://google.com')).toBe(true);
    expect(isValidUrl('http://news.com/article?id=123')).toBe(true);
  });

  it('should invalidate plain text', () => {
    expect(isValidUrl('This is a fake news article')).toBe(false);
  });

  it('should invalidate incomplete URLs', () => {
    expect(isValidUrl('www.google.com')).toBe(false); // missing protocol
  });
});
