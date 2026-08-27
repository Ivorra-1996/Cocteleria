import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// jsdom no implementa estas APIs; las usan efectos de la app.
window.scrollTo = vi.fn();

class IntersectionObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal('IntersectionObserver', IntersectionObserverMock);

// Con `globals: false` hay que desmontar a mano entre tests.
afterEach(() => {
  cleanup();
});
