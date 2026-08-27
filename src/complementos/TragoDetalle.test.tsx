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
  strIngredient3: '   ', // vacío: se descarta
  strMeasure3: null,
};

describe('TragoDetalle', () => {
  test('muestra nombre, meta, ingredientes y preparación', () => {
    render(<TragoDetalle trago={negroni} onCerrar={() => {}} />);
    expect(screen.getByRole('dialog', { name: 'Negroni' })).toBeInTheDocument();
    expect(screen.getByText('Old-fashioned glass')).toBeInTheDocument();
    expect(screen.getByText('Gin')).toBeInTheDocument();
    expect(screen.getByText('Campari')).toBeInTheDocument();
    expect(
      screen.getByText('Revolvé con hielo y colá sobre hielo nuevo.'),
    ).toBeInTheDocument();
  });

  test('descarta los ingredientes vacíos', () => {
    const { container } = render(
      <TragoDetalle trago={negroni} onCerrar={() => {}} />,
    );
    expect(container.querySelectorAll('.detalle__ingredientes li')).toHaveLength(2);
  });

  test('Escape y el botón "Cerrar" llaman onCerrar', async () => {
    const onCerrar = vi.fn();
    const user = userEvent.setup();
    render(<TragoDetalle trago={negroni} onCerrar={onCerrar} />);

    await user.keyboard('{Escape}');
    expect(onCerrar).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: 'Cerrar' }));
    expect(onCerrar).toHaveBeenCalledTimes(2);
  });
});
