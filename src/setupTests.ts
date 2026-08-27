import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// jsdom no implementa scrollTo; lo usan efectos como el de TragoDetalle.
window.scrollTo = vi.fn();

// Con `globals: false` hay que desmontar a mano entre tests.
afterEach(() => {
  cleanup();
});
