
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

  it('handles a negative first number', () => {
  expect(subtract(-5, 3)).toBe(-8);
});

it('handles decimal subtraction', () => {
  expect(subtract(0.3, 0.1)).toBeCloseTo(0.2);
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

  it('handles negative numbers', () => {
  expect(multiply(-5, 3)).toBe(-15);
});

it('handles small decimal values', () => {
  expect(multiply(0.1, 0.2)).toBeCloseTo(0.02);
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

  it('rounds to three decimal places', () => {
  expect(roundTo(3.14159, 3)).toBe(3.142);
});

it('rounds to the nearest whole number', () => {
  expect(roundTo(7.86, 0)).toBe(8);
});
});
