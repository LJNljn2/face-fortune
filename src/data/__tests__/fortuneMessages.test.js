import { describe, it, expect } from 'vitest';
import {
  getGradientLabel,
  getRandomMessage,
  getFeatureKeys,
  getFeatureMeta,
} from '../fortuneMessages.js';

describe('getGradientLabel', () => {
  it('returns correct label for each gradient', () => {
    expect(getGradientLabel('high')).toBe('上佳');
    expect(getGradientLabel('medium')).toBe('中等');
    expect(getGradientLabel('low')).toBe('一般');
  });

  it('returns 未知 for unknown gradient', () => {
    expect(getGradientLabel('unknown')).toBe('未知');
    expect(getGradientLabel(undefined)).toBe('未知');
  });
});

describe('getRandomMessage', () => {
  it('returns a message object for valid feature and gradient', () => {
    const msg = getRandomMessage('forehead', 'high');
    expect(msg).toBeTruthy();
    expect(msg).toHaveProperty('classical');
    expect(msg).toHaveProperty('modern');
    expect(msg).toHaveProperty('scores');
  });

  it('returns null for invalid feature key', () => {
    expect(getRandomMessage('nonexistent', 'high')).toBeNull();
  });

  it('returns null for invalid gradient', () => {
    expect(getRandomMessage('forehead', 'extreme')).toBeNull();
  });

  it('returns message with valid scores for all dimensions', () => {
    const msg = getRandomMessage('nose', 'medium');
    expect(msg).toBeTruthy();
    for (const dim of ['wealth', 'career', 'love', 'health', 'relationships']) {
      expect(typeof msg.scores[dim]).toBe('number');
      expect(msg.scores[dim]).toBeGreaterThan(0);
    }
  });
});

describe('getFeatureKeys', () => {
  it('returns array of all feature keys', () => {
    const keys = getFeatureKeys();
    expect(keys).toContain('forehead');
    expect(keys).toContain('browGap');
    expect(keys).toContain('nose');
    expect(keys).toContain('faceShape');
    expect(keys.length).toBe(9);
  });
});

describe('getFeatureMeta', () => {
  it('returns name and label for valid feature', () => {
    const meta = getFeatureMeta('forehead');
    expect(meta).toEqual({ name: '天庭', label: '额头' });
  });

  it('returns null for invalid feature key', () => {
    expect(getFeatureMeta('nonexistent')).toBeNull();
  });

  it('returns meta for all feature keys', () => {
    const keys = getFeatureKeys();
    for (const key of keys) {
      const meta = getFeatureMeta(key);
      expect(meta).toBeTruthy();
      expect(typeof meta.name).toBe('string');
      expect(typeof meta.label).toBe('string');
    }
  });
});
