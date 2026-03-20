import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import AnalyzerForm from './AnalyzerForm';

describe('AnalyzerForm Component', () => {
  it('renders correctly', () => {
    render(<AnalyzerForm onAnalyze={vi.fn()} isLoading={false} />);
    expect(screen.getByRole('textbox', { name: /Paste news article or review text here/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Verify Credibility/i })).toBeInTheDocument();
  });

  it('button is disabled when input is empty', () => {
    render(<AnalyzerForm onAnalyze={vi.fn()} isLoading={false} />);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('calls onAnalyze with input on submit', () => {
    const analyzeMock = vi.fn();
    render(<AnalyzerForm onAnalyze={analyzeMock} isLoading={false} />);
    
    const input = screen.getByRole('textbox');
    const button = screen.getByRole('button');

    fireEvent.change(input, { target: { value: 'Test article content' } });
    expect(button).not.toBeDisabled();

    fireEvent.click(button);
    expect(analyzeMock).toHaveBeenCalledWith('Test article content');
    expect(analyzeMock).toHaveBeenCalledTimes(1);
  });

  it('shows loading state and disables inputs when isLoading is true', () => {
    render(<AnalyzerForm onAnalyze={vi.fn()} isLoading={true} />);
    
    const input = screen.getByRole('textbox');
    const button = screen.getByRole('button');

    expect(input).toBeDisabled();
    expect(button).toBeDisabled();
    expect(screen.getByText(/Analyzing.../i)).toBeInTheDocument();
  });
});
