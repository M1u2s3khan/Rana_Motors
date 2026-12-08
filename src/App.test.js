import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Rana Motors booking section', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /book a service/i })).toBeInTheDocument();
});
