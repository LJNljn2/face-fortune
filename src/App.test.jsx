import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App.jsx';

describe('App', () => {
  it('renders landing page by default', () => {
    render(<App />);
    expect(screen.getByText('AI 面相大师')).toBeInTheDocument();
  });

  it('navigates away from landing on button click', async () => {
    render(<App />);
    fireEvent.click(screen.getByText('开始拍照'));

    // Capture page loads, shows camera error or camera UI
    await waitFor(() => {
      expect(screen.getByText('拍照页面')).toBeInTheDocument();
    }, { timeout: 3000 });
  });
});
