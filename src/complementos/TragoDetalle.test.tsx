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
  strInstructions: 'Revolvé con hielo y colá sobre hielo nuevo.',
  strGlass: 'Old-fashioned glass',
  strIngredient1: 'Gin',
  strMeasure1: '1 oz',
  strIngredient2: 'Campari',
  strMeasure2: '1 oz',
  strIngredient3: 'Cáscara de naranja',
  strMeasure3: null, // sin medida
  strIngredient4: '   ', // vacío: se descarta
  strMeasure4: null,
};

describe('TragoDetalle', () => {
  test('muestra nombre, meta, ingredientes y preparación', () => {
    render(<TragoDetalle trago={negroni} onVolver={() => {}} />);
    expect(screen.getByRole('heading', { level: 1, name: 'Negroni' })).toBeInTheDocument();
    expect(screen.getByText('Old-fashioned glass')).toBeInTheDocument();
    expect(screen.getByText('Gin — 1 oz')).toBeInTheDocument();
    expect(screen.getByText('Cáscara de naranja')).toBeInTheDocument(); // sin medida
    expect(
      screen.getByText('Revolvé con hielo y colá sobre hielo nuevo.'),
    ).toBeInTheDocument();
  });

  test('descarta los ingredientes vacíos', () => {
    const { container } = render(
      <TragoDetalle trago={negroni} onVolver={() => {}} />,
    );
    expect(container.querySelectorAll('.detalle__ingredientes li')).toHaveLength(3);
  });

  test('"Volver a la carta" y Escape llaman onVolver', async () => {
    const onVolver = vi.fn();
    const user = userEvent.setup();
    render(<TragoDetalle trago={negroni} onVolver={onVolver} />);

    await user.click(screen.getByRole('button', { name: /volver a la carta/i }));
    expect(onVolver).toHaveBeenCalledTimes(1);

    await user.keyboard('{Escape}');
    expect(onVolver).toHaveBeenCalledTimes(2);
  });
});
