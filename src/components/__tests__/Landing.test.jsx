import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Landing from '../../pages/Landing.jsx';

describe('Landing', () => {
  it('renders the app title', () => {
    render(<Landing onNavigate={vi.fn()} />);
    expect(screen.getByText('AI 面相大师')).toBeInTheDocument();
  });

  it('renders the subtitle', () => {
    render(<Landing onNavigate={vi.fn()} />);
    expect(screen.getByText('上传照片，AI 为你解读面相')).toBeInTheDocument();
  });

  it('renders 3 steps', () => {
    render(<Landing onNavigate={vi.fn()} />);
    expect(screen.getByText('拍照')).toBeInTheDocument();
    expect(screen.getByText('AI 分析')).toBeInTheDocument();
    expect(screen.getByText('查看结果')).toBeInTheDocument();
  });

  it('renders CTA button that navigates to capture', () => {
    const onNavigate = vi.fn();
    render(<Landing onNavigate={onNavigate} />);
    const btn = screen.getByText('开始拍照');
    fireEvent.click(btn);
    expect(onNavigate).toHaveBeenCalledWith('capture');
  });

  it('renders disclaimer', () => {
    render(<Landing onNavigate={vi.fn()} />);
    expect(screen.getByText(/本结果仅供娱乐/)).toBeInTheDocument();
  });
});
