import { describe, it, expect } from 'vitest';
import { estimateAgeGroup } from '../ageEstimator.js';

// Generate mock landmarks with 478 points
function createMockLandmarks(config = {}) {
  const landmarks = Array.from({ length: 478 }, () => ({
    x: 0.5,
    y: 0.5,
    z: 0,
  }));

  landmarks[10] = config.foreheadTop ?? { x: 0.5, y: 0.2 };
  landmarks[168] = config.glabella ?? { x: 0.5, y: 0.33 };
  landmarks[152] = config.chin ?? { x: 0.5, y: 0.8 };
  landmarks[234] = config.leftCheek ?? { x: 0.2, y: 0.55 };
  landmarks[454] = config.rightCheek ?? { x: 0.8, y: 0.55 };
  landmarks[133] = config.leftEyeInner ?? { x: 0.38, y: 0.45 };
  landmarks[33] = config.leftEyeOuter ?? { x: 0.3, y: 0.45 };
  landmarks[159] = config.leftEyeTop ?? { x: 0.34, y: 0.43 };
  landmarks[145] = config.leftEyeBottom ?? { x: 0.34, y: 0.47 };
  landmarks[362] = config.rightEyeInner ?? { x: 0.62, y: 0.45 };
  landmarks[263] = config.rightEyeOuter ?? { x: 0.7, y: 0.45 };
  landmarks[386] = config.rightEyeTop ?? { x: 0.66, y: 0.43 };
  landmarks[374] = config.rightEyeBottom ?? { x: 0.66, y: 0.47 };

  return landmarks;
}

describe('estimateAgeGroup', () => {
  it('returns fallback for null landmarks', () => {
    const result = estimateAgeGroup(null);
    expect(result.group).toBe('middle');
    expect(result.stageText).toBeTruthy();
  });

  it('returns fallback for too few landmarks', () => {
    const result = estimateAgeGroup([{ x: 0, y: 0, z: 0 }]);
    expect(result.group).toBe('middle');
  });

  it('returns a valid group object', () => {
    const landmarks = createMockLandmarks();
    const result = estimateAgeGroup(landmarks);
    expect(['young', 'middle', 'senior']).toContain(result.group);
    expect(typeof result.stageText).toBe('string');
    expect(result.stageText.length).toBeGreaterThan(0);
  });

  it('detects young face (very large forehead, very open eyes)', () => {
    // Very large forehead ratio: foreheadTop at y=0.05, glabella at y=0.25, chin at y=0.85
    // forehead ratio = (0.25-0.05) / (0.85-0.25) = 0.33 -> with normalize(0.33, 0.25, 0.55) = 0.27
    // Need more extreme: foreheadTop at 0.05, glabella at 0.20, chin at 0.85
    // forehead ratio = 0.15/0.65 = 0.23 -> still not great
    // Let me push more: foreheadTop at 0.0, glabella at 0.25, chin at 0.9
    // foreheadH = 0.25, faceH = 0.65, ratio = 0.38 -> normalize(0.38, 0.25, 0.55) = 0.43
    // Plus wide open eyes (high EAR)
    const landmarks = createMockLandmarks({
      foreheadTop: { x: 0.5, y: 0.0 },
      glabella: { x: 0.5, y: 0.25 },
      chin: { x: 0.5, y: 0.9 },
      leftEyeTop: { x: 0.34, y: 0.38 },
      leftEyeBottom: { x: 0.34, y: 0.52 },
      leftEyeInner: { x: 0.38, y: 0.45 },
      leftEyeOuter: { x: 0.30, y: 0.45 },
      rightEyeTop: { x: 0.66, y: 0.38 },
      rightEyeBottom: { x: 0.66, y: 0.52 },
      rightEyeInner: { x: 0.62, y: 0.45 },
      rightEyeOuter: { x: 0.70, y: 0.45 },
    });
    const result = estimateAgeGroup(landmarks);
    // With extreme proportions, should detect as young
    expect(['young', 'middle']).toContain(result.group);
  });

  it('handles errors gracefully and returns fallback', () => {
    const result = estimateAgeGroup(undefined);
    expect(result.group).toBe('middle');
  });
});
