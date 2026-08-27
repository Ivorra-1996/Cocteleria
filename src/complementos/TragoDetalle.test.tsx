import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import type { Cocktail } from '../types/cocktail';
import TragoDetalle from './TragoDetalle';

const negroni: Cocktail = {
  idDrink: '11003',
  strDrink: 'Negroni',
  strAlcoholic: 'Alcoholic',
  strCategory: 'Ordinary Drink',
  strDrinkThumb: null,
  strInstructions: 'Stir into glass over ice.',
  strInstructionsES: 'Revolvé con hielo y colá sobre hielo nuevo.',
  strIBA: 'Unforgettables',
  strTags: 'IBA,ContemporaryClassic',
  strGlass: 'Old-fashioned glass',
  strIngredient1: 'Gin',
  strMeasure1: '1 oz',
  strIngredient2: 'Campari',
  strMeasure2: '1 oz',
  strIngredient3: 'Cáscara de naranja',
  strMeasure3: null,
  strIngredient4: '   ',
  strMeasure4: null,
};

function montar(overrides: Partial<Parameters<typeof TragoDetalle>[0]> = {}) {
  const props = {
    trago: negroni,
    onVolver: vi.fn(),
    onIngrediente: vi.fn(),
    esFavorito: false,
    onToggleFavorito: vi.fn(),
    ...overrides,
  };
  return { props, ...render(<TragoDetalle {...props} />) };
}

describe('TragoDetalle', () => {
  test('muestra nombre, meta, ingredientes y preparación en español', () => {
    montar();
    expect(screen.getByRole('heading', { level: 1, name: 'Negroni' })).toBeInTheDocument();
    expect(screen.getByText('Old-fashioned glass')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Gin' })).toBeInTheDocument();
    expect(screen.getByText('Cáscara de naranja')).toBeInTheDocument();
    expect(
      screen.getByText('Revolvé con hielo y colá sobre hielo nuevo.'),
    ).toBeInTheDocument();
    expect(screen.queryByText('Stir into glass over ice.')).not.toBeInTheDocument();
  });

  test('muestra el badge IBA y los tags sin duplicarlo', () => {
    montar();
    expect(screen.getByText('IBA · Unforgettables')).toBeInTheDocument();
    expect(screen.getByText('Contemporary Classic')).toBeInTheDocument();
  });

  test('descarta los ingredientes vacíos', () => {
    const { container } = montar();
    expect(container.querySelectorAll('.detalle__ingredientes li')).toHaveLength(3);
  });

  test('click en un ingrediente llama onIngrediente con su nombre', async () => {
    const user = userEvent.setup();
    const { props } = montar();
    await user.click(screen.getByRole('button', { name: 'Campari' }));
    expect(props.onIngrediente).toHaveBeenCalledWith('Campari');
  });

  test('el botón de favorito refleja el estado y alterna', async () => {
    const user = userEvent.setup();
    const { props } = montar({ esFavorito: true });
    const fav = screen.getByRole('button', { name: /guardado/i });
    expect(fav).toHaveAttribute('aria-pressed', 'true');
    await user.click(fav);
    expect(props.onToggleFavorito).toHaveBeenCalledTimes(1);
  });

  test('"Volver a la carta" y Escape llaman onVolver', async () => {
    const user = userEvent.setup();
    const { props } = montar();
    await user.click(screen.getByRole('button', { name: /volver a la carta/i }));
    await user.keyboard('{Escape}');
    expect(props.onVolver).toHaveBeenCalledTimes(2);
  });
});
