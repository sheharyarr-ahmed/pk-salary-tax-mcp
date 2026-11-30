import { expect, it } from 'vitest';

// Drill: this test fails on purpose so CI goes red. This branch is never merged.
it('drill: adds two numbers', () => {
  expect(1 + 1).toBe(3);
});
