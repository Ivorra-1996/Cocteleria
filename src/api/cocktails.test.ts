import { afterEach, expect, test, vi } from 'vitest';
import { buscarAlAzar, buscarPorId, buscarTragos, filtrarPorIngrediente } from './cocktails';

function mockFetch(respuesta: Partial<Response> & { json?: () => Promise<unknown> }) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => ({ ok: true, status: 200, ...respuesta }) as Response),
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

test('devuelve [] cuando la API responde drinks: null', async () => {
  mockFetch({ json: async () => ({ drinks: null }) });
  await expect(buscarTragos('s', 'noexiste')).resolves.toEqual([]);
});

test('devuelve la lista de tragos cuando hay resultados', async () => {
  mockFetch({ json: async () => ({ drinks: [{ idDrink: '1', strDrink: 'Mojito' }] }) });
  const tragos = await buscarTragos('f', 'm');
  expect(tragos).toHaveLength(1);
  expect(tragos[0].strDrink).toBe('Mojito');
});

test('lanza un Error cuando la respuesta HTTP falla', async () => {
  mockFetch({ ok: false, status: 500, json: async () => ({}) });
  await expect(buscarTragos('s', 'daiquiri')).rejects.toThrow('500');
});

test('codifica el valor en la URL', async () => {
  const fetchSpy = vi.fn(async () => ({ ok: true, status: 200, json: async () => ({ drinks: [] }) }) as Response);
  vi.stubGlobal('fetch', fetchSpy);

  await buscarTragos('s', 'gin tonic');

  expect(fetchSpy).toHaveBeenCalledWith(expect.stringContaining('?s=gin%20tonic'));
});

test('buscarAlAzar pega a random.php y devuelve un trago', async () => {
  const fetchSpy = vi.fn(async () => ({
    ok: true,
    status: 200,
    json: async () => ({ drinks: [{ idDrink: '9', strDrink: 'Zombie' }] }),
  }) as Response);
  vi.stubGlobal('fetch', fetchSpy);

  await expect(buscarAlAzar()).resolves.toMatchObject({ strDrink: 'Zombie' });
  expect(fetchSpy).toHaveBeenCalledWith(expect.stringContaining('/random.php'));
});

test('buscarAlAzar devuelve null si no hay trago', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => ({ ok: true, status: 200, json: async () => ({ drinks: null }) }) as Response),
  );
  await expect(buscarAlAzar()).resolves.toBeNull();
});

test('filtrarPorIngrediente pega a filter.php?i=', async () => {
  const fetchSpy = vi.fn(async () => ({ ok: true, status: 200, json: async () => ({ drinks: [] }) }) as Response);
  vi.stubGlobal('fetch', fetchSpy);
  await filtrarPorIngrediente('Gin');
  expect(fetchSpy).toHaveBeenCalledWith(expect.stringContaining('/filter.php?i=Gin'));
});

test('buscarPorId pega a lookup.php?i= y devuelve el trago', async () => {
  const fetchSpy = vi.fn(async () => ({
    ok: true,
    status: 200,
    json: async () => ({ drinks: [{ idDrink: '11003', strDrink: 'Negroni' }] }),
  }) as Response);
  vi.stubGlobal('fetch', fetchSpy);
  await expect(buscarPorId('11003')).resolves.toMatchObject({ strDrink: 'Negroni' });
  expect(fetchSpy).toHaveBeenCalledWith(expect.stringContaining('/lookup.php?i=11003'));
});
