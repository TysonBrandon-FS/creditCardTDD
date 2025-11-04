const creditC = require('./creditC');

describe('Credit Card Obscure Tests', () => {
  test('Obscures all digits except last 4', () => {
    expect(creditC('1234567812345678')).toBe('************5678');
  });

  test('Returns invalid for card length below 12', () => {
    expect(creditC('1234567')).toBe('Invalid card length');
  });

  test('Returns invalid for card length above 16', () => {
    expect(creditC('12345678901234567890')).toBe('Invalid card length');
  });
});

