import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Con `globals: false` hay que desmontar a mano entre tests.
afterEach(() => {
  cleanup();
});
