/**
 * Age group estimator based on MediaPipe face landmarks.
 * Uses geometric proportions as a weak heuristic — purely entertainment,
 * accuracy is intentionally low. Falls back silently on error.
 *
 * MediaPipe FaceLandmarker uses 478 landmarks (indexed 0–477).
 */

import { distance } from './faceGeometry.js';

const LM = {
  foreheadTop: 10,
  glabella: 168,
  chin: 152,
  leftBrowInner: 70,
  rightBrowInner: 300,
  leftCheek: 234,
  rightCheek: 454,
  leftEyeInner: 133,
  leftEyeOuter: 33,
  leftEyeTop: 159,
  leftEyeBottom: 145,
  rightEyeInner: 362,
  rightEyeOuter: 263,
  rightEyeTop: 386,
  rightEyeBottom: 374,
  noseTip: 1,
  noseBridge: 6,
};

/**
 * Estimate age group from face landmarks.
 *
 * @param {Array<{x:number,y:number,z:number}>} landmarks — 478 MediaPipe landmarks
 * @returns {{ group: 'young'|'middle'|'senior', stageText: string }}
 */
export function estimateAgeGroup(landmarks) {
  // Default fallback — silent failure is intentional
  const fallback = { group: 'middle', stageText: '正值壮年，运势如虹' };

  try {
    if (!landmarks || landmarks.length < 300) return fallback;

    const lm = landmarks;
    const faceH = distance(lm[LM.foreheadTop], lm[LM.chin]);
    const faceW = distance(lm[LM.leftCheek], lm[LM.rightCheek]);

    // 1. Forehead-to-face ratio — larger relative forehead → younger
    const foreheadH = distance(lm[LM.foreheadTop], lm[LM.glabella]);
    const foreheadRatio = faceH > 0 ? foreheadH / faceH : 0.33;

    // 2. Face aspect ratio — longer face → more mature
    const aspectRatio = faceW > 0 ? faceH / faceW : 1.3;

    // 3. Eye openness — wider eyes → younger
    const leftEar = distance(lm[LM.leftEyeTop], lm[LM.leftEyeBottom]);
    const leftEyeW = distance(lm[LM.leftEyeInner], lm[LM.leftEyeOuter]);
    const rightEar = distance(lm[LM.rightEyeTop], lm[LM.rightEyeBottom]);
    const rightEyeW = distance(lm[LM.rightEyeInner], lm[LM.rightEyeOuter]);
    const avgEar = ((leftEar + leftEyeW > 0 ? leftEar / leftEyeW : 0) +
                    (rightEar + rightEyeW > 0 ? rightEar / rightEyeW : 0)) / 2;

    // Normalize to 0-1 contributions
    const fScore = Math.min(1, Math.max(0, (foreheadRatio - 0.25) / 0.2));
    const aScore = Math.min(1, Math.max(0, (aspectRatio - 1.0) / 0.7));
    const eScore = Math.min(1, Math.max(0, (avgEar - 0.15) / 0.2));

    // Combined: higher = younger
    const combined = fScore * 0.4 + (1 - aScore) * 0.35 + eScore * 0.25;

    if (combined >= 0.55) {
      return { group: 'young', stageText: '青春正好，潜力无限' };
    }
    if (combined >= 0.4) {
      return { group: 'middle', stageText: '正值壮年，运势如虹' };
    }
    return { group: 'senior', stageText: '阅历丰富，厚积薄发' };
  } catch {
    return fallback;
  }
}
