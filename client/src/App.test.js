import { render, screen } from '@testing-library/react';
import App from './App';

// Mock window.matchMedia
window.matchMedia = window.matchMedia || function() {
    return {
        matches: false,
        addListener: function() {},
        removeListener: function() {}
    };
};

test('renders synchronize products button', () => {
  render(<App />);
  const buttonElement = screen.getByText(/Sync Products/i);
  expect(buttonElement).toBeInTheDocument();
});