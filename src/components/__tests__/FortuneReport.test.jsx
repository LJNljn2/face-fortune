import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import FortuneReport from '../FortuneReport.jsx';

const mockFeatures = {
  forehead: {
    meta: { name: '天庭', label: '额头' },
    gradient: 'high',
    message: {
      classical: '天庭饱满，地阁方圆',
      modern: '你的额头宽阔饱满',
      scores: { wealth: 85, career: 90, love: 75, health: 80, relationships: 80 },
    },
  },
  nose: {
    meta: { name: '财帛宫', label: '鼻子' },
    gradient: 'medium',
    message: {
      classical: '鼻相端正，财路平稳',
      modern: '你的财运稳定',
      scores: { wealth: 70, career: 70, love: 70, health: 75, relationships: 70 },
    },
  },
  faceShape: {
    meta: { name: '面形宫', label: '脸型' },
    gradient: 'high',
    shape: 'oval',
    message: {
      classical: '鹅蛋脸型，温婉大气',
      modern: '你兼具魅力和涵养',
      scores: { wealth: 75, career: 80, love: 90, health: 80, relationships: 85 },
    },
  },
};

describe('FortuneReport', () => {
  it('renders summary section', () => {
    render(<FortuneReport features={mockFeatures} summary="综合运势很好" />);
    expect(screen.getByText('综合运势很好')).toBeInTheDocument();
  });

  it('renders all feature classical quotes in italics', () => {
    const { container } = render(<FortuneReport features={mockFeatures} summary="测试" />);
    const italicPs = container.querySelectorAll('p.italic');
    const texts = Array.from(italicPs).map((p) => p.textContent);
    expect(texts.some((t) => t.includes('天庭饱满'))).toBe(true);
    expect(texts.some((t) => t.includes('鼻相端正'))).toBe(true);
    expect(texts.some((t) => t.includes('鹅蛋脸型'))).toBe(true);
  });

  it('renders modern descriptions', () => {
    render(<FortuneReport features={mockFeatures} summary="测试" />);
    expect(screen.getByText('你的额头宽阔饱满')).toBeInTheDocument();
    expect(screen.getByText('你的财运稳定')).toBeInTheDocument();
    expect(screen.getByText('你兼具魅力和涵养')).toBeInTheDocument();
  });

  it('renders feature names with labels', () => {
    const { container } = render(<FortuneReport features={mockFeatures} summary="测试" />);
    const h4s = container.querySelectorAll('h4');
    const headings = Array.from(h4s).map((h) => h.textContent);
    expect(headings.some((h) => h.includes('天庭') && h.includes('额头'))).toBe(true);
    expect(headings.some((h) => h.includes('财帛宫') && h.includes('鼻子'))).toBe(true);
    expect(headings.some((h) => h.includes('面形宫') && h.includes('脸型'))).toBe(true);
  });

  it('renders shape classification for faceShape', () => {
    const { container } = render(<FortuneReport features={mockFeatures} summary="测试" />);
    const shapeSpans = container.querySelectorAll('.text-gray-500.text-xs.ml-2');
    expect(shapeSpans.length).toBeGreaterThan(0);
    expect(shapeSpans[0].textContent).toContain('鹅蛋脸');
  });

  it('renders gradient labels', () => {
    render(<FortuneReport features={mockFeatures} summary="测试" />);
    // 上佳 appears twice (forehead high + faceShape high), 中等 once
    const highLabels = screen.getAllByText('上佳');
    expect(highLabels.length).toBe(2);
    expect(screen.getByText('中等')).toBeInTheDocument();
  });

  it('renders disclaimer', () => {
    render(<FortuneReport features={mockFeatures} summary="测试" />);
    expect(screen.getByText(/本结果仅供娱乐/)).toBeInTheDocument();
  });

  it('renders without summary', () => {
    render(<FortuneReport features={mockFeatures} />);
    expect(screen.queryByText('综合运势')).not.toBeInTheDocument();
    // Classical text still renders
    const { container } = render(<FortuneReport features={mockFeatures} />);
    const italicPs = container.querySelectorAll('p.italic');
    expect(italicPs.length).toBeGreaterThan(0);
  });

  it('renders blessing message', () => {
    render(<FortuneReport features={mockFeatures} summary="测试" />);
    expect(screen.getByText(/恭喜发财/)).toBeInTheDocument();
  });
});
