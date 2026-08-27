import { render, screen } from '@testing-library/react';
import App from './App';

test('muestra el titulo y el buscador', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /el pipex/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /buscar/i })).toBeInTheDocument();
});
