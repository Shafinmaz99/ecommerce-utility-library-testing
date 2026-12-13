
import { describe, it, expect } from 'vitest';

import {
  subtract,
  multiply
} from '../src/math/basicMathUtils.js';

import {
  roundTo
} from '../src/math/roundingUtils.js';

// Tests for subtracting discounts or stock
describe('subtract function', () => {
  it('subtracts a discount', () => {
    expect(subtract(100, 20)).toBe(80);
  });

  it('subtracts zero', () => {
    expect(subtract(50, 0)).toBe(50);
  });

  it('handles a negative result', () => {
    expect(subtract(5, 10)).toBe(-5);
  });
});

// Tests for calculating product totals
describe('multiply function', () => {
  it('calculates price times quantity', () => {
    expect(multiply(20, 3)).toBe(60);
  });

  it('handles zero quantity', () => {
    expect(multiply(50, 0)).toBe(0);
  });

  it('handles decimal prices', () => {
    expect(multiply(19.99, 2)).toBeCloseTo(39.98);
  });
});

// Tests for rounding product prices
describe('roundTo function', () => {
  it('rounds a price to two decimals', () => {
    expect(roundTo(12.345, 2)).toBe(12.35);
  });

  it('rounds down correctly', () => {
    expect(roundTo(18.124, 2)).toBe(18.12);
  });

  it('handles a whole number', () => {
    expect(roundTo(25, 2)).toBe(25);
  });
});
