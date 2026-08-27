import { afterEach, expect, test, vi } from 'vitest';
import { buscarTragos } from './cocktails';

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
