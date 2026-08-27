import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { Cocktail } from '../types/cocktail';
import { useTragos } from './useTragos';

// Vitest sube el vi.mock por encima de los imports.
vi.mock('../api/cocktails', () => ({
  buscarTragos: vi.fn(),
  filtrarPorIngrediente: vi.fn(),
}));
import { buscarTragos, filtrarPorIngrediente } from '../api/cocktails';

const mock = vi.mocked(buscarTragos);
const mockIng = vi.mocked(filtrarPorIngrediente);

function trago(id: string): Cocktail {
  return {
    idDrink: id,
    strDrink: `Trago ${id}`,
    strAlcoholic: null,
    strCategory: null,
    strDrinkThumb: null,
    strInstructions: null,
    strGlass: null,
  };
}

beforeEach(() => {
  mock.mockReset();
  mockIng.mockReset();
});

describe('useTragos', () => {
  test('estado inicial', () => {
    const { result } = renderHook(() => useTragos());
    expect(result.current.tragos).toEqual([]);
    expect(result.current.cargando).toBe(false);
    expect(result.current.error).toBeNull();
    expect(result.current.haBuscado).toBe(false);
  });

  test('ignora términos vacíos o en blanco', async () => {
    const { result } = renderHook(() => useTragos());
    await act(async () => {
      await result.current.buscar('s', '   ');
    });
    expect(mock).not.toHaveBeenCalled();
    expect(result.current.haBuscado).toBe(false);
  });

  test('búsqueda con resultados', async () => {
    mock.mockResolvedValue([trago('1'), trago('2')]);
    const { result } = renderHook(() => useTragos());

    await act(async () => {
      await result.current.buscar('s', '  negroni  ');
    });

    expect(mock).toHaveBeenCalledWith('s', 'negroni'); // recorta el término
    expect(result.current.tragos).toHaveLength(2);
    expect(result.current.haBuscado).toBe(true);
    expect(result.current.error).toBeNull();
    expect(result.current.cargando).toBe(false);
  });

  test('sin resultados no se trata como error', async () => {
    mock.mockResolvedValue([]);
    const { result } = renderHook(() => useTragos());

    await act(async () => {
      await result.current.buscar('f', 'z');
    });

    expect(result.current.tragos).toEqual([]);
    expect(result.current.haBuscado).toBe(true);
    expect(result.current.error).toBeNull();
  });

  test('un error de la API se guarda como mensaje y limpia la lista', async () => {
    mock.mockRejectedValue(new Error('La API respondió con estado 500'));
    const { result } = renderHook(() => useTragos());

    await act(async () => {
      await result.current.buscar('s', 'daiquiri');
    });

    expect(result.current.error).toBe('La API respondió con estado 500');
    expect(result.current.tragos).toEqual([]);
    expect(result.current.cargando).toBe(false);
  });

  test('cargando es true mientras la promesa está pendiente', async () => {
    let resolver!: (v: Cocktail[]) => void;
    mock.mockReturnValue(new Promise<Cocktail[]>((res) => { resolver = res; }));
    const { result } = renderHook(() => useTragos());

    let pendiente!: Promise<void>;
    act(() => {
      pendiente = result.current.buscar('s', 'gin');
    });
    await waitFor(() => expect(result.current.cargando).toBe(true));

    await act(async () => {
      resolver([]);
      await pendiente;
    });
    expect(result.current.cargando).toBe(false);
  });

  test('reintentar repite la última búsqueda', async () => {
    mock.mockResolvedValue([trago('1')]);
    const { result } = renderHook(() => useTragos());
    await act(async () => {
      await result.current.buscar('f', 'm');
    });

    mock.mockClear();
    mock.mockResolvedValue([trago('1'), trago('2')]);
    await act(async () => {
      result.current.reintentar();
    });

    await waitFor(() => expect(result.current.tragos).toHaveLength(2));
    expect(mock).toHaveBeenCalledWith('f', 'm');
  });

  test('reintentar sin búsqueda previa no hace nada', async () => {
    const { result } = renderHook(() => useTragos());
    await act(async () => {
      result.current.reintentar();
    });
    expect(mock).not.toHaveBeenCalled();
  });

  test('buscarPorIngrediente usa filter.php y reintentar repite eso', async () => {
    mockIng.mockResolvedValue([trago('1')]);
    const { result } = renderHook(() => useTragos());

    await act(async () => {
      await result.current.buscarPorIngrediente('Gin');
    });
    expect(mockIng).toHaveBeenCalledWith('Gin');
    expect(result.current.tragos).toHaveLength(1);

    mockIng.mockClear();
    await act(async () => {
      result.current.reintentar();
    });
    await waitFor(() => expect(mockIng).toHaveBeenCalledWith('Gin'));
  });
});
