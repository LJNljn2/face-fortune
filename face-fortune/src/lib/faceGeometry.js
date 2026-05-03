/**
 * Face geometry calculation utilities.
 * All functions accept landmark points with { x, y } shape
 * (as returned by MediaPipe FaceMesh, normalized 0–1).
 */

/** Euclidean distance between two 2D points. */
export function distance(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}

/** Ratio of two distances (numerator / denominator). */
export function ratio(numA, numB, denA, denB) {
  const num = distance(numA, numB);
  const den = distance(denA, denB);
  if (den === 0) return 0;
  return num / den;
}

/** Angle (degrees) at point `vertex` formed by the segments to `a` and `b`. */
export function angle(vertex, a, b) {
  const v1 = { x: a.x - vertex.x, y: a.y - vertex.y };
  const v2 = { x: b.x - vertex.x, y: b.y - vertex.y };
  const dot = v1.x * v2.x + v1.y * v2.y;
  const mag1 = Math.sqrt(v1.x * v1.x + v1.y * v1.y);
  const mag2 = Math.sqrt(v2.x * v2.x + v2.y * v2.y);
  if (mag1 === 0 || mag2 === 0) return 0;
  const cos = Math.max(-1, Math.min(1, dot / (mag1 * mag2)));
  return (Math.acos(cos) * 180) / Math.PI;
}

/**
 * Normalize a value to 0–1 given an expected [min, max] range.
 * Result is clamped to [0, 1].
 */
export function normalize(value, min, max) {
  if (max === min) return 0.5;
  return Math.max(0, Math.min(1, (value - min) / (max - min)));
}
