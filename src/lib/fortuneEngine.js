/**
 * Face fortune calculation engine.
 * Maps MediaPipe face landmarks to fortune feature values and gradients.
 *
 * MediaPipe FaceLandmarker uses 478 landmarks (indexed 0–477).
 * All landmarks are { x, y, z } normalized to [0, 1].
 * Coordinate system: x → right, y → down, origin at top-left of image.
 */

import { distance, ratio, angle, normalize } from './faceGeometry.js';
import { getRandomMessage, getFeatureKeys, getFeatureMeta } from '../data/fortuneMessages.js';
import { filterMessages } from '../data/sensitiveWords.js';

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
  // Nose
  noseTip: 1,
  noseBridge: 6,
  noseBottom: 2,
  leftNoseWing: 98,
  rightNoseWing: 327,
  // Temples
  leftTemple: 54,
  rightTemple: 284,
  // Mouth
  upperLipTop: 13,
  upperLipCenter: 12,
  lowerLipCenter: 15,
  lowerLipBottom: 14,
  leftMouthCorner: 61,
  rightMouthCorner: 291,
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

// ── Lower-face feature calculators ───────────────────────────────────

/**
 * Nose (财帛宫): nose wing width / face width + nose bridge height.
 * Wider nose wings and higher bridge → higher gradient.
 */
function calcNose(landmarks) {
  const noseWidth = distance(landmarks[LM.leftNoseWing], landmarks[LM.rightNoseWing]);
  const faceWidth = distance(landmarks[LM.leftCheek], landmarks[LM.rightCheek]);
  if (faceWidth === 0) return { value: 0.5, gradient: 'medium', raw: 0 };

  const widthRatio = noseWidth / faceWidth;

  // Nose bridge height: nose bridge y vs nose tip y (y increases downward)
  const noseH = distance(landmarks[LM.noseBridge], landmarks[LM.noseTip]);
  const faceH = distance(landmarks[LM.foreheadTop], landmarks[LM.chin]);
  const bridgeRatio = faceH === 0 ? 0 : noseH / faceH;

  // Combine 50/50
  const widthNorm = normalize(widthRatio, 0.2, 0.4);
  const bridgeNorm = normalize(bridgeRatio, 0.1, 0.25);
  const value = widthNorm * 0.5 + bridgeNorm * 0.5;
  return { value, gradient: valueToGradient(value), raw: widthRatio };
}

/**
 * Eye corner / temple (夫妻宫): outer eye corner angle + temple distance.
 * Upward-angled eye corners and wider temples → higher gradient.
 */
function calcTemple(landmarks) {
  // Outer eye corner angle relative to horizontal
  const leftOuter = landmarks[LM.leftEyeOuter];
  const leftInner = landmarks[LM.leftEyeInner];
  const rightOuter = landmarks[LM.rightEyeOuter];
  const rightInner = landmarks[LM.rightEyeInner];

  // Angle at outer corner between inner corner and a horizontal reference
  const leftRef = { x: leftOuter.x - 0.1, y: leftOuter.y };
  const rightRef = { x: rightOuter.x + 0.1, y: rightOuter.y };
  const leftAngle = angle(leftOuter, leftInner, leftRef);
  const rightAngle = angle(rightOuter, rightInner, rightRef);
  const avgAngle = (leftAngle + rightAngle) / 2;

  // Temple distance relative to face width
  const templeDist = distance(landmarks[LM.leftTemple], landmarks[LM.rightTemple]);
  const faceWidth = distance(landmarks[LM.leftCheek], landmarks[LM.rightCheek]);
  if (faceWidth === 0) return { value: 0.5, gradient: 'medium', raw: 0 };

  const templeRatio = templeDist / faceWidth;

  const angleNorm = normalize(avgAngle, 160, 180);
  const templeNorm = normalize(templeRatio, 0.85, 1.15);
  const value = angleNorm * 0.5 + templeNorm * 0.5;
  return { value, gradient: valueToGradient(value), raw: avgAngle };
}

/**
 * Chin (福德宫): chin length / face length + chin roundness.
 * Longer and rounder chin → higher gradient.
 */
function calcChin(landmarks) {
  // Chin length: nose bottom to chin
  const chinH = distance(landmarks[LM.noseBottom], landmarks[LM.chin]);
  const faceH = distance(landmarks[LM.foreheadTop], landmarks[LM.chin]);
  if (faceH === 0) return { value: 0.5, gradient: 'medium', raw: 0 };

  const chinRatio = chinH / faceH;

  // Chin roundness: angle at chin between left cheek and right cheek
  // Wider angle → rounder chin
  const roundness = angle(landmarks[LM.chin], landmarks[LM.leftCheek], landmarks[LM.rightCheek]);

  const ratioNorm = normalize(chinRatio, 0.25, 0.45);
  const roundNorm = normalize(roundness, 100, 160);
  const value = ratioNorm * 0.5 + roundNorm * 0.5;
  return { value, gradient: valueToGradient(value), raw: chinRatio };
}

/**
 * Mouth shape: lip thickness ratio + mouth corner angle.
 * Thicker lips and upturned corners → higher gradient.
 */
function calcMouth(landmarks) {
  // Lip thickness: (upper lip top to lower lip bottom) / mouth width
  const lipH = distance(landmarks[LM.upperLipTop], landmarks[LM.lowerLipBottom]);
  const mouthW = distance(landmarks[LM.leftMouthCorner], landmarks[LM.rightMouthCorner]);
  if (mouthW === 0) return { value: 0.5, gradient: 'medium', raw: 0 };

  const thicknessRatio = lipH / mouthW;

  // Mouth corner angle: angle at left mouth corner between upper lip and horizontal
  // Upward angle → smile → higher gradient
  const upperLip = landmarks[LM.upperLipCenter];
  const leftCorner = landmarks[LM.leftMouthCorner];
  const rightCorner = landmarks[LM.rightMouthCorner];
  const leftRef = { x: leftCorner.x - 0.1, y: leftCorner.y };
  const rightRef = { x: rightCorner.x + 0.1, y: rightCorner.y };
  const leftCornerAngle = angle(leftCorner, upperLip, leftRef);
  const rightCornerAngle = angle(rightCorner, upperLip, rightRef);
  const avgCornerAngle = (leftCornerAngle + rightCornerAngle) / 2;

  const thickNorm = normalize(thicknessRatio, 0.2, 0.5);
  const cornerNorm = normalize(avgCornerAngle, 150, 180);
  const value = thickNorm * 0.5 + cornerNorm * 0.5;
  return { value, gradient: valueToGradient(value), raw: thicknessRatio };
}

/**
 * Face shape classification: face length/width ratio → round/square/oval/long.
 * Returns value and shape classification string.
 */
function calcFaceShape(landmarks) {
  const faceH = distance(landmarks[LM.foreheadTop], landmarks[LM.chin]);
  const faceW = distance(landmarks[LM.leftCheek], landmarks[LM.rightCheek]);
  if (faceW === 0) return { value: 0.5, gradient: 'medium', raw: 0, shape: 'oval' };

  const aspectRatio = faceH / faceW;

  // Cheekbone position relative to face height
  const leftCheek = landmarks[LM.leftCheek];
  const foreheadTop = landmarks[LM.foreheadTop];
  const cheekRelativeY = faceH === 0 ? 0.5 : (leftCheek.y - foreheadTop.y) / faceH;

  // Classify shape based on aspect ratio and cheekbone position
  let shape;
  if (aspectRatio < 1.2) {
    shape = cheekRelativeY > 0.5 ? 'round' : 'square';
  } else if (aspectRatio > 1.5) {
    shape = 'long';
  } else {
    shape = 'oval';
  }

  // Map shape to fortune value: oval > round > square > long
  const shapeValues = { oval: 0.75, round: 0.6, square: 0.45, long: 0.35 };
  const value = shapeValues[shape] || 0.5;
  return { value, gradient: valueToGradient(value), raw: aspectRatio, shape };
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

/**
 * Calculate all lower-face fortune features from landmarks.
 *
 * @param {Array<{x:number,y:number,z:number}>} landmarks — 478 MediaPipe landmarks
 * @returns {Object} feature results keyed by feature name
 */
export function calculateLowerFeatures(landmarks) {
  return {
    nose: calcNose(landmarks),
    temple: calcTemple(landmarks),
    chin: calcChin(landmarks),
    mouthShape: calcMouth(landmarks),
    faceShape: calcFaceShape(landmarks),
  };
}

// ── Fortune selection ───────────────────────────────────────────────────

const DIMENSIONS = ['wealth', 'career', 'love', 'health', 'relationships'];

/**
 * Combine all calculated features into a structured fortune report.
 *
 * @param {Object} features — merged output of calculateUpperFeatures + calculateLowerFeatures
 *   Each key maps to { value, gradient, raw } (faceShape also has `shape`)
 * @returns {Object} fortune report:
 *   { features: { [key]: { message, gradient, raw, shape? } },
 *     scores: { wealth, career, love, health, relationships },
 *     summary: string }
 */
export function selectFortune(features, ageGroup) {
  const featureKeys = getFeatureKeys();
  const report = {};
  const scoreAccum = {};
  DIMENSIONS.forEach((d) => (scoreAccum[d] = { total: 0, count: 0 }));

  for (const key of featureKeys) {
    const feat = features[key];
    if (!feat) continue;

    const { gradient, raw, shape } = feat;
    // Pick a random message; filter sensitive words first
    const rawMsg = getRandomMessage(key, gradient);
    let message = rawMsg;
    if (rawMsg) {
      const filtered = filterMessages([rawMsg]);
      message = filtered.length > 0 ? filtered[0] : null;
    }

    if (message) {
      DIMENSIONS.forEach((d) => {
        if (message.scores && typeof message.scores[d] === 'number') {
          scoreAccum[d].total += message.scores[d];
          scoreAccum[d].count += 1;
        }
      });
    }

    const entry = {
      meta: getFeatureMeta(key),
      gradient,
      raw,
      message,
    };
    if (shape) entry.shape = shape;
    report[key] = entry;
  }

  // Average dimension scores
  const scores = {};
  DIMENSIONS.forEach((d) => {
    scores[d] = scoreAccum[d].count > 0 ? Math.round(scoreAccum[d].total / scoreAccum[d].count) : 50;
  });

  // Age-based score emphasis
  if (ageGroup === 'young') {
    scores.wealth = Math.min(100, scores.wealth + 3);
    scores.career = Math.min(100, scores.career + 3);
  } else if (ageGroup === 'senior') {
    scores.health = Math.min(100, scores.health + 3);
    scores.relationships = Math.min(100, scores.relationships + 3);
  }

  // Build summary from top features
  const summary = buildSummary(report);

  return { features: report, scores, summary, ageGroup };
}

/**
 * Generate a human-readable summary combining at least 5 features.
 */
function buildSummary(report) {
  const entries = Object.entries(report).filter(([, v]) => v && v.message);
  // Sort by score average descending
  entries.sort(([, a], [, b]) => {
    const avgA = DIMENSIONS.reduce((s, d) => s + (a.message?.scores?.[d] || 50), 0) / DIMENSIONS.length;
    const avgB = DIMENSIONS.reduce((s, d) => s + (b.message?.scores?.[d] || 50), 0) / DIMENSIONS.length;
    return avgB - avgA;
  });

  const parts = entries.slice(0, 5).map(([, v]) => {
    const label = v.meta?.label || '';
    const classical = v.message?.classical || '';
    return `${label}：${classical}`;
  });

  const greetings = [
    '你的面相整体运势上佳，多个特征显示你拥有不错的天赋和潜力。',
    '综合来看，你的面相特征各有所长，充满正能量。',
    '从面相分析来看，你的各项特征都展现出积极的信号。',
  ];
  const greeting = greetings[Math.floor(Math.random() * greetings.length)];

  return `${greeting}${parts.join('；')}。`;
}
