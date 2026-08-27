import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { Cocktail } from './types/cocktail';
import App from './App';

vi.mock('./api/cocktails', () => ({
  buscarTragos: vi.fn(),
  buscarAlAzar: vi.fn(),
  buscarPorId: vi.fn(),
  filtrarPorIngrediente: vi.fn(),
}));
import { buscarAlAzar, buscarTragos } from './api/cocktails';

const negroni: Cocktail = {
  idDrink: '11003',
  strDrink: 'Negroni',
  strAlcoholic: 'Alcoholic',
  strCategory: 'Ordinary Drink',
  strGlass: 'Old-fashioned glass',
  strDrinkThumb: null,
  strInstructions: 'Stir with ice.',
};

beforeEach(() => {
  vi.mocked(buscarTragos).mockReset().mockResolvedValue([negroni]);
  vi.mocked(buscarAlAzar).mockReset().mockResolvedValue(negroni);
  history.replaceState(null, '', '/');
  localStorage.clear();
});

describe('App', () => {
  test('render inicial: título, buscador y los 26 botones A–Z', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /la cripta/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /invocar/i })).toBeInTheDocument();
    for (const letra of 'abcdefghijklmnopqrstuvwxyz') {
      expect(screen.getByRole('button', { name: letra })).toBeInTheDocument();
    }
  });

  test('buscar por nombre y abrir el detalle de una tarjeta', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(
      screen.getByPlaceholderText('Invocá un trago por su nombre…'),
      'negroni',
    );
    await user.click(screen.getByRole('button', { name: /invocar/i }));

    const titulo = await screen.findByRole('heading', { level: 2, name: 'Negroni' });
    await user.click(titulo.closest('button')!);

    expect(await screen.findByRole('heading', { level: 1, name: 'Negroni' })).toBeInTheDocument();
    expect(screen.getByText('Stir with ice.')).toBeInTheDocument();
  });

  test('"Al azar" abre el detalle de un cóctel al azar', async () => {
    const user = userEvent.setup();
    render(<App />);

    const nav = screen.getByRole('navigation', { name: 'Principal' });
    await user.click(within(nav).getByRole('button', { name: /al azar/i }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Negroni' })).toBeInTheDocument();
    expect(vi.mocked(buscarAlAzar)).toHaveBeenCalled();
  });
});
