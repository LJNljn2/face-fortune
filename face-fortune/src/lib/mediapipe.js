/**
 * MediaPipe FaceLandmarker wrapper.
 * Loads the face-landmark model and exposes a simple detectFace() API.
 */
import { FilesetResolver, FaceLandmarker } from '@mediapipe/tasks-vision';

/** @type {FaceLandmarker | null} */
let landmarker = null;

/**
 * Initialize the FaceLandmarker model.
 * Safe to call multiple times — subsequent calls return the existing instance.
 *
 * @param {object}  opts
 * @param {'CPU'|'GPU'} [opts.delegate='CPU']  — inference backend
 * @param {Function} [opts.onProgress]          — optional progress callback (0-1)
 * @returns {Promise<FaceLandmarker>}
 */
export async function initFaceMesh({ delegate = 'CPU', onProgress } = {}) {
  if (landmarker) return landmarker;

  const vision = await FilesetResolver.forVisionTasks(
    'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm',
  );

  if (onProgress) onProgress(0.3);

  landmarker = await FaceLandmarker.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath:
        'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/latest/face_landmarker.task',
      delegate,
    },
    runningMode: 'IMAGE',
    numFaces: 2,
  });

  if (onProgress) onProgress(1);
  return landmarker;
}

/**
 * Detect face landmarks in an image element.
 *
 * @param {HTMLImageElement|HTMLVideoElement|HTMLCanvasElement} imageElement
 * @returns {Promise<{ success: boolean, landmarks: Array<{x:number,y:number,z:number}>[], error?: string }>}
 */
export async function detectFace(imageElement) {
  if (!landmarker) {
    throw new Error('FaceLandmarker not initialized — call initFaceMesh() first');
  }

  try {
    const result = landmarker.detect(imageElement);

    if (!result.faceLandmarks || result.faceLandmarks.length === 0) {
      return { success: false, landmarks: [], error: 'no_face_detected' };
    }

    if (result.faceLandmarks.length > 1) {
      return { success: false, landmarks: [], error: 'multiple_faces_detected' };
    }

    // Convert NormalizedLandmark[][] → plain arrays expected by faceGeometry.js
    const landmarks = result.faceLandmarks[0].map((lm) => ({
      x: lm.x,
      y: lm.y,
      z: lm.z,
    }));

    return { success: true, landmarks };
  } catch (err) {
    return { success: false, landmarks: [], error: err.message || 'detection_failed' };
  }
}

/**
 * Release the model and free memory.
 */
export function disposeFaceMesh() {
  if (landmarker) {
    landmarker.close();
    landmarker = null;
  }
}
