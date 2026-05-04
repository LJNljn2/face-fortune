import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ZodiacPicker from '../ZodiacPicker.jsx';

describe('ZodiacPicker', () => {
  it('renders all 12 zodiac signs', () => {
    render(<ZodiacPicker onConfirm={vi.fn()} onSkip={vi.fn()} />);
    expect(screen.getByText('鼠')).toBeInTheDocument();
    expect(screen.getByText('牛')).toBeInTheDocument();
    expect(screen.getByText('虎')).toBeInTheDocument();
    expect(screen.getByText('龙')).toBeInTheDocument();
    expect(screen.getByText('猪')).toBeInTheDocument();
  });

  it('renders all 12 months', () => {
    render(<ZodiacPicker onConfirm={vi.fn()} onSkip={vi.fn()} />);
    expect(screen.getByText('一月')).toBeInTheDocument();
    expect(screen.getByText('六月')).toBeInTheDocument();
    expect(screen.getByText('十二月')).toBeInTheDocument();
  });

  it('renders skip and confirm buttons', () => {
    render(<ZodiacPicker onConfirm={vi.fn()} onSkip={vi.fn()} />);
    expect(screen.getByText('跳过')).toBeInTheDocument();
    expect(screen.getByText('确认')).toBeInTheDocument();
  });

  it('calls onSkip when skip is clicked', () => {
    const onSkip = vi.fn();
    render(<ZodiacPicker onConfirm={vi.fn()} onSkip={onSkip} />);
    fireEvent.click(screen.getByText('跳过'));
    expect(onSkip).toHaveBeenCalledTimes(1);
  });

  it('calls onConfirm with selected zodiac data', () => {
    const onConfirm = vi.fn();
    render(<ZodiacPicker onConfirm={onConfirm} onSkip={vi.fn()} />);

    // Select dragon
    fireEvent.click(screen.getByText('龙'));

    // Select month 6
    fireEvent.click(screen.getByText('六月'));

    // Confirm
    fireEvent.click(screen.getByText('确认'));

    expect(onConfirm).toHaveBeenCalledWith({ zodiac: 'dragon', birthMonth: 6 });
  });

  it('confirm button is disabled when nothing selected', () => {
    render(<ZodiacPicker onConfirm={vi.fn()} onSkip={vi.fn()} />);
    const confirmBtn = screen.getByText('确认');
    expect(confirmBtn).toBeDisabled();
  });

  it('highlights selected zodiac', () => {
    render(<ZodiacPicker onConfirm={vi.fn()} onSkip={vi.fn()} />);
    const dragonBtn = screen.getByText('龙').closest('button');
    fireEvent.click(dragonBtn);
    expect(dragonBtn.className).toContain('yellow-400');
  });

  it('calls onConfirm with null values when only zodiac selected', () => {
    const onConfirm = vi.fn();
    render(<ZodiacPicker onConfirm={onConfirm} onSkip={vi.fn()} />);

    fireEvent.click(screen.getByText('鼠'));
    fireEvent.click(screen.getByText('确认'));

    expect(onConfirm).toHaveBeenCalledWith({ zodiac: 'rat', birthMonth: null });
  });
});
