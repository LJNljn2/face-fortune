import { describe, it, expect } from 'vitest';
import { containsSensitiveWord, filterMessages } from '../sensitiveWords.js';

describe('containsSensitiveWord', () => {
  it('returns true for text containing sensitive words', () => {
    expect(containsSensitiveWord('你将面临死亡')).toBe(true);
    expect(containsSensitiveWord('破产在即')).toBe(true);
    expect(containsSensitiveWord('离婚不可避免')).toBe(true);
  });

  it('returns false for clean text', () => {
    expect(containsSensitiveWord('天庭饱满，运势极佳')).toBe(false);
    expect(containsSensitiveWord('你是一个好人')).toBe(false);
  });

  it('returns false for empty string', () => {
    expect(containsSensitiveWord('')).toBe(false);
  });

  it('detects all categories of sensitive words', () => {
    expect(containsSensitiveWord('疾病缠身')).toBe(true);
    expect(containsSensitiveWord('心中充满怨恨')).toBe(true);
    expect(containsSensitiveWord('负债累累')).toBe(true);
    expect(containsSensitiveWord('暴力行为')).toBe(true);
    expect(containsSensitiveWord('鬼魂缠绕')).toBe(true);
  });
});

describe('filterMessages', () => {
  it('filters out messages with sensitive words', () => {
    const messages = [
      { classical: '天庭饱满', modern: '你的额头很好' },
      { classical: '面临死劫', modern: '运势不佳' },
      { classical: '鼻如悬胆', modern: '财运亨通' },
    ];
    const filtered = filterMessages(messages);
    expect(filtered).toHaveLength(2);
    expect(filtered[0].classical).toBe('天庭饱满');
    expect(filtered[1].classical).toBe('鼻如悬胆');
  });

  it('checks both classical and modern fields', () => {
    const messages = [
      { classical: '好面相', modern: '你会生病但会好' },
      { classical: '天庭饱满', modern: '运势极佳' },
    ];
    const filtered = filterMessages(messages);
    expect(filtered).toHaveLength(1);
    expect(filtered[0].classical).toBe('天庭饱满');
  });

  it('returns empty array if all messages filtered', () => {
    const messages = [
      { classical: '死劫难逃', modern: '灾祸连连' },
    ];
    const filtered = filterMessages(messages);
    expect(filtered).toHaveLength(0);
  });

  it('returns all messages if none have sensitive words', () => {
    const messages = [
      { classical: '天庭饱满', modern: '运势极佳' },
      { classical: '鼻如悬胆', modern: '财运亨通' },
    ];
    const filtered = filterMessages(messages);
    expect(filtered).toHaveLength(2);
  });
});
