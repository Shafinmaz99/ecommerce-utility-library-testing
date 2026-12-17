
import { describe, it, expect } from 'vitest';

import { sum } from '../src/math/statisticsUtils.js';
import { filter, groupBy } from '../src/collections/groupCollectionUtils.js';
import { sortAscending } from '../src/arrays/sortArrayUtils.js';
import { isInteger } from '../src/validation/numberValidationUtils.js';
import { isEmail } from '../src/validation/emailValidationUtils.js';

// Calculate the total price of an order.
describe('sum function', () => {
  it('adds product prices', () => {
    expect(sum([10, 20, 5])).toBe(35);
  });

  it('handles an empty order', () => {
    expect(sum([])).toBe(0);
  });

  it('handles decimal prices', () => {
    expect(sum([0.1, 0.2, 0.3])).toBeCloseTo(0.6);
  });

  it('handles an order with one product', () => {
    expect(sum([19.99])).toBeCloseTo(19.99);
  });

  it('handles a discount in the order', () => {
    expect(sum([100, -20, 5])).toBe(85);
  });
});

// Select products using stock availability.
describe('filter function', () => {
  const products = [
    { id: 1, stock: 5 },
    { id: 2, stock: 0 },
    { id: 3, stock: 2 }
  ];

  it('selects available products', () => {
    expect(filter(products, p => p.stock > 0))
      .toEqual([products[0], products[2]]);
  });

  it('handles an empty inventory', () => {
    expect(filter([], p => p.stock > 0)).toEqual([]);
  });

  it('returns no products when stock is zero', () => {
  const outOfStock = [{ id: 4, stock: 0 }];
  expect(filter(outOfStock, p => p.stock > 0))
    .toEqual([]);
});
it('selects products matching a different condition', () => {
  expect(filter(products, p => p.stock === 0))
    .toEqual([products[1]]);
});

it('does not modify the original product list', () => {
  const original = products.map(p => ({ ...p }));
  filter(products, p => p.stock > 0);
  expect(products).toEqual(original);
});
});
// Group products by their category.
describe('groupBy function', () => {
  const products = [
    { id: 1, category: 'Books' },
    { id: 2, category: 'Books' },
    { id: 3, category: 'Electronics' }
  ];

  it('groups products by category', () => {
    expect(groupBy(products, 'category')).toEqual({
      Books: [products[0], products[1]],
      Electronics: [products[2]]
    });
  });

  it('handles an empty product list', () => {
    expect(groupBy([], 'category')).toEqual({});
  });

  it('handles one product', () => {
    expect(groupBy([products[0]], 'category'))
      .toEqual({ Books: [products[0]] });
  });
  it('preserves product order within each category', () => {
  const items = [
    { id: 4, category: 'Books' },
    { id: 5, category: 'Electronics' },
    { id: 6, category: 'Books' }
  ];
  expect(groupBy(items, 'category').Books)
    .toEqual([items[0], items[2]]);
});

it('does not modify the original product list', () => {
  const original = products.map(p => ({ ...p }));
  groupBy(products, 'category');
  expect(products).toEqual(original);
});
});

// Sort product prices in numerical order.
describe('sortAscending function', () => {
  it('sorts prices from low to high', () => {
    expect(sortAscending([100, 9, 20]))
      .toEqual([9, 20, 100]);
  });

  it('handles negative prices and zero', () => {
    expect(sortAscending([2, -1, 0]))
      .toEqual([-1, 0, 2]);
  });

  it('does not modify original prices', () => {
    const prices = [30, 10, 20];
    sortAscending(prices);
    expect(prices).toEqual([30, 10, 20]);
  });
  it('handles duplicate prices', () => {
  expect(sortAscending([20, 10, 20, 5]))
    .toEqual([5, 10, 20, 20]);
});

it('handles an empty price list', () => {
  expect(sortAscending([])).toEqual([]);
});
});

// Validate inventory quantities.
describe('isInteger function', () => {
  it('accepts a whole stock quantity', () => {
    expect(isInteger(5)).toBe(true);
  });

  it('rejects decimal stock quantities', () => {
    expect(isInteger(2.5)).toBe(false);
  });

  it('rejects a number stored as text', () => {
    expect(isInteger('5')).toBe(false);
  });
  it('accepts zero as an integer', () => {
  expect(isInteger(0)).toBe(true);
});

it('accepts negative whole numbers', () => {
  expect(isInteger(-5)).toBe(true);
});
});

// Validate customer email addresses.
describe('isEmail function', () => {
  it('accepts a valid customer email', () => {
    expect(isEmail('customer@example.com')).toBe(true);
  });

  it('rejects an address without @', () => {
    expect(isEmail('customerexample.com')).toBe(false);
  });

  it('rejects an empty email address', () => {
    expect(isEmail('')).toBe(false);
  });
    it('accepts an email with a subdomain', () => {
    expect(isEmail('orders@mail.example.com')).toBe(true);
  });

  it('rejects an email without a domain', () => {
    expect(isEmail('customer@')).toBe(false);
  });
});
