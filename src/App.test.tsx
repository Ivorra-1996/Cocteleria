import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import App from './App';

describe('App', () => {
  test('muestra el título y el buscador', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /la cripta/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /invocar/i })).toBeInTheDocument();
  });

  test('renderiza un botón por cada letra del abecedario', () => {
    render(<App />);
    for (const letra of 'abcdefghijklmnopqrstuvwxyz') {
      expect(screen.getByRole('button', { name: letra })).toBeInTheDocument();
    }
  });
});
