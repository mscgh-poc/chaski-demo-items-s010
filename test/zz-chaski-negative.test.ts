import { it, expect } from 'vitest';

// Demo negativa Chaski H06: falla a propósito para comprobar el gate. No fusionar.
it('demo negativa: debe fallar', () => {
  expect(1 + 1).toBe(3);
});
