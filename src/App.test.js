import { render, screen } from '@testing-library/react';
import App from './App';

test('renders cart component', () => {
  render(<App />);
  const element = screen.getByText(/cart/i); // or any text visible in your UI
  expect(element).toBeInTheDocument();
});