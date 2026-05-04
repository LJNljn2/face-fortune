import { describe, it, expect } from 'vitest';
import { getZodiacFortune, getZodiacKeys } from '../zodiacFortune.js';

describe('getZodiacFortune', () => {
  it('returns fortune data for valid key', () => {
    const rat = getZodiacFortune('rat');
    expect(rat).toBeTruthy();
    expect(rat.name).toBe('鼠');
    expect(rat.label).toBe('子鼠');
    expect(rat).toHaveProperty('element');
    expect(rat).toHaveProperty('fortune');
    expect(rat).toHaveProperty('tip');
    expect(rat).toHaveProperty('scores');
  });

  it('returns null for invalid key', () => {
    expect(getZodiacFortune('nonexistent')).toBeNull();
  });

  it('each fortune has valid scores for all dimensions', () => {
    const keys = getZodiacKeys();
    for (const key of keys) {
      const zodiac = getZodiacFortune(key);
      for (const dim of ['wealth', 'career', 'love', 'health', 'relationships']) {
        expect(typeof zodiac.scores[dim]).toBe('number');
        expect(zodiac.scores[dim]).toBeGreaterThanOrEqual(0);
        expect(zodiac.scores[dim]).toBeLessThanOrEqual(100);
      }
    }
  });
});

describe('getZodiacKeys', () => {
  it('returns all 12 zodiac keys', () => {
    const keys = getZodiacKeys();
    expect(keys.length).toBe(12);
    expect(keys).toContain('rat');
    expect(keys).toContain('dragon');
    expect(keys).toContain('pig');
  });

  it('each key returns a valid fortune', () => {
    const keys = getZodiacKeys();
    for (const key of keys) {
      const fortune = getZodiacFortune(key);
      expect(fortune).toBeTruthy();
      expect(typeof fortune.fortune).toBe('string');
    }
  });
});
