import { describe, it, expect } from 'vitest';
import { distance, ratio, angle, normalize } from '../faceGeometry.js';

describe('distance', () => {
  it('returns 0 for identical points', () => {
    expect(distance({ x: 0, y: 0 }, { x: 0, y: 0 })).toBe(0);
  });

  it('computes horizontal distance', () => {
    expect(distance({ x: 0, y: 0 }, { x: 3, y: 0 })).toBe(3);
  });

  it('computes vertical distance', () => {
    expect(distance({ x: 0, y: 0 }, { x: 0, y: 4 })).toBe(4);
  });

  it('computes diagonal distance (3-4-5 triangle)', () => {
    expect(distance({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5);
  });

  it('handles negative coordinates', () => {
    expect(distance({ x: -3, y: -4 }, { x: 0, y: 0 })).toBe(5);
  });
});

describe('ratio', () => {
  it('returns correct ratio of two distances', () => {
    // num = distance(0,0 -> 3,0) = 3, den = distance(0,0 -> 4,0) = 4
    const r = ratio({ x: 0, y: 0 }, { x: 3, y: 0 }, { x: 0, y: 0 }, { x: 4, y: 0 });
    expect(r).toBeCloseTo(0.75);
  });

  it('returns 0 when denominator distance is 0', () => {
    const r = ratio({ x: 1, y: 1 }, { x: 2, y: 2 }, { x: 0, y: 0 }, { x: 0, y: 0 });
    expect(r).toBe(0);
  });
});

describe('angle', () => {
  it('returns 90 degrees for a right angle', () => {
    const vertex = { x: 0, y: 0 };
    const a = { x: 1, y: 0 };
    const b = { x: 0, y: 1 };
    expect(angle(vertex, a, b)).toBeCloseTo(90);
  });

  it('returns 180 degrees for a straight line', () => {
    const vertex = { x: 0, y: 0 };
    const a = { x: -1, y: 0 };
    const b = { x: 1, y: 0 };
    expect(angle(vertex, a, b)).toBeCloseTo(180);
  });

  it('returns 0 when vertex coincides with a point', () => {
    const vertex = { x: 0, y: 0 };
    const a = { x: 0, y: 0 };
    const b = { x: 1, y: 0 };
    expect(angle(vertex, a, b)).toBe(0);
  });

  it('returns 0 when vertex coincides with b', () => {
    const vertex = { x: 0, y: 0 };
    const a = { x: 1, y: 0 };
    const b = { x: 0, y: 0 };
    expect(angle(vertex, a, b)).toBe(0);
  });
});

describe('normalize', () => {
  it('returns 0.5 for midpoint', () => {
    expect(normalize(5, 0, 10)).toBe(0.5);
  });

  it('returns 0 for min value', () => {
    expect(normalize(0, 0, 10)).toBe(0);
  });

  it('returns 1 for max value', () => {
    expect(normalize(10, 0, 10)).toBe(1);
  });

  it('clamps below 0', () => {
    expect(normalize(-5, 0, 10)).toBe(0);
  });

  it('clamps above 1', () => {
    expect(normalize(15, 0, 10)).toBe(1);
  });

  it('returns 0.5 when min equals max', () => {
    expect(normalize(5, 5, 5)).toBe(0.5);
  });
});
