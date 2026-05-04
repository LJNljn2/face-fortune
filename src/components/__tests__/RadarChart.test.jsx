import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import RadarChart from '../RadarChart.jsx';

const mockScores = {
  wealth: 80,
  career: 75,
  love: 90,
  health: 65,
  relationships: 85,
};

describe('RadarChart', () => {
  it('renders dimension labels', () => {
    render(<RadarChart scores={mockScores} />);
    expect(screen.getByText(/财运/)).toBeInTheDocument();
    expect(screen.getByText(/事业/)).toBeInTheDocument();
    expect(screen.getByText(/感情/)).toBeInTheDocument();
    expect(screen.getByText(/健康/)).toBeInTheDocument();
    expect(screen.getByText(/人际/)).toBeInTheDocument();
  });

  it('renders score values', () => {
    render(<RadarChart scores={mockScores} />);
    expect(screen.getByText('80')).toBeInTheDocument();
    expect(screen.getByText('75')).toBeInTheDocument();
    expect(screen.getByText('90')).toBeInTheDocument();
    expect(screen.getByText('65')).toBeInTheDocument();
    expect(screen.getByText('85')).toBeInTheDocument();
  });

  it('defaults to 50 for missing scores', () => {
    render(<RadarChart scores={{ wealth: 70 }} />);
    expect(screen.getByText('70')).toBeInTheDocument();
    // career should default to 50
    const fiftyValues = screen.getAllByText('50');
    expect(fiftyValues.length).toBeGreaterThanOrEqual(4);
  });
});
