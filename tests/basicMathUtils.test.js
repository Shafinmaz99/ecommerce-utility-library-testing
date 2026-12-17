
import { describe, it, expect } from 'vitest';
import { add } from '../src/math/basicMathUtils.js';

describe('add function', () => {
  it('should add two positive numbers', () => {
    expect(add(5, 3)).toBe(8);
  });

  it('should add zero correctly', () => {
    expect(add(10, 0)).toBe(10);
  });

  it('should add negative numbers', () => {
    expect(add(-5, -3)).toBe(-8);
  });

  it('should add positive and negative numbers', () => {
  expect(add(-7, 12)).toBe(5);
});

it('should handle decimal addition', () => {
  expect(add(0.1, 0.2)).toBeCloseTo(0.3);
});
});
