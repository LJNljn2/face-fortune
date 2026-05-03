/**
 * Face fortune calculation engine.
 * Maps MediaPipe face landmarks to fortune feature values and gradients.
 *
 * MediaPipe FaceLandmarker uses 478 landmarks (indexed 0–477).
 * All landmarks are { x, y, z } normalized to [0, 1].
 * Coordinate system: x → right, y → down, origin at top-left of image.
 */

import { distance, ratio, angle, normalize } from './faceGeometry.js';

// ── Landmark index constants ──────────────────────────────────────────
const LM = {
  foreheadTop: 10,
  glabella: 168,
  chin: 152,
  leftBrowInner: 70,
  leftBrowOuter: 105,
  rightBrowInner: 300,
  rightBrowOuter: 334,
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
};

// ── Gradient mapping ──────────────────────────────────────────────────
function valueToGradient(v) {
  if (v >= 0.6) return 'high';
  if (v >= 0.33) return 'medium';
  return 'low';
}

// ── Feature calculators ───────────────────────────────────────────────

/**
 * Forehead (天庭): forehead height / total face height.
 * Higher ratio → broader forehead → higher gradient.
 */
function calcForehead(landmarks) {
  const top = landmarks[LM.foreheadTop];
  const brow = landmarks[LM.glabella];
  const chin = landmarks[LM.chin];

  const foreheadH = distance(top, brow);
  const faceH = distance(brow, chin);
  if (faceH === 0) return { value: 0.5, gradient: 'medium', raw: 0 };

  const raw = foreheadH / faceH;
  const value = normalize(raw, 0.25, 0.55);
  return { value, gradient: valueToGradient(value), raw };
}

/**
 * Brow gap (印堂): inner brow distance / face width.
 * Wider gap → more open/calm demeanor → higher gradient.
 */
function calcBrowGap(landmarks) {
  const left = landmarks[LM.leftBrowInner];
  const right = landmarks[LM.rightBrowInner];
  const faceLeft = landmarks[LM.leftCheek];
  const faceRight = landmarks[LM.rightCheek];

  const raw = ratio(left, right, faceLeft, faceRight);
  const value = normalize(raw, 0.15, 0.35);
  return { value, gradient: valueToGradient(value), raw };
}

/**
 * Brow shape (兄弟宫): brow length relative to eye width + brow tail angle.
 * Longer brows and more arched tails → higher gradient.
 */
function calcBrowShape(landmarks) {
  // Left brow length vs left eye width
  const browLen = distance(landmarks[LM.leftBrowInner], landmarks[LM.leftBrowOuter]);
  const eyeW = distance(landmarks[LM.leftEyeInner], landmarks[LM.leftEyeOuter]);
  if (eyeW === 0) return { value: 0.5, gradient: 'medium', raw: 0 };

  const lengthRatio = browLen / eyeW;

  // Brow tail angle: higher y of outer brow relative to inner brow → more arch
  const browInner = landmarks[LM.leftBrowInner];
  const browOuter = landmarks[LM.leftBrowOuter];
  // Angle at mid-brow between inner and outer with a horizontal reference
  const midX = (browInner.x + browOuter.x) / 2;
  const midY = (browInner.y + browOuter.y) / 2;
  const midBrow = { x: midX, y: midY };
  const horizontalRef = { x: midX + 0.1, y: midY };
  const archAngle = angle(midBrow, browInner, horizontalRef);

  // Combine: lengthRatio ~1.2–3.0, archAngle ~150–180 (flat→arched)
  const lenNorm = normalize(lengthRatio, 1.5, 3.0);
  const archNorm = normalize(archAngle, 160, 180);
  const value = lenNorm * 0.6 + archNorm * 0.4;
  return { value, gradient: valueToGradient(value), raw: lengthRatio };
}

/**
 * Eye area (田宅宫): eye width / eye height ratio (aspect ratio).
 * More open eyes (lower aspect ratio) → higher gradient.
 */
function calcEyeArea(landmarks) {
  // Average left and right eye openness
  const leftEyeW = distance(landmarks[LM.leftEyeInner], landmarks[LM.leftEyeOuter]);
  const leftEyeH = distance(landmarks[LM.leftEyeTop], landmarks[LM.leftEyeBottom]);
  const rightEyeW = distance(landmarks[LM.rightEyeInner], landmarks[LM.rightEyeOuter]);
  const rightEyeH = distance(landmarks[LM.rightEyeTop], landmarks[LM.rightEyeBottom]);

  const avgEyeW = (leftEyeW + rightEyeW) / 2;
  const avgEyeH = (leftEyeH + rightEyeH) / 2;
  if (avgEyeH === 0) return { value: 0.5, gradient: 'medium', raw: 0 };

  // Eye aspect ratio: smaller = more open eyes
  const ear = avgEyeH / avgEyeW;
  // EAR typically ranges ~0.15 (narrow) to ~0.35 (wide open)
  const value = normalize(ear, 0.15, 0.35);
  return { value, gradient: valueToGradient(value), raw: ear };
}

// ── Public API ────────────────────────────────────────────────────────

/**
 * Calculate all upper-face fortune features from landmarks.
 *
 * @param {Array<{x:number,y:number,z:number}>} landmarks — 478 MediaPipe landmarks
 * @returns {Object} feature results keyed by feature name
 */
export function calculateUpperFeatures(landmarks) {
  return {
    forehead: calcForehead(landmarks),
    browGap: calcBrowGap(landmarks),
    browShape: calcBrowShape(landmarks),
    eyeArea: calcEyeArea(landmarks),
  };
}
