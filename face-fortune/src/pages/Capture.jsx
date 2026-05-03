import { useState, useEffect, useRef, useCallback } from 'react';
import Camera from '../components/Camera';
import FaceGuide from '../components/FaceGuide';
import LoadingOverlay from '../components/LoadingOverlay';
import { initFaceMesh, detectFace } from '../lib/mediapipe';

export default function Capture({ onNavigate }) {
  const [capturedImage, setCapturedImage] = useState(null);
  const [modelProgress, setModelProgress] = useState(0);
  const [modelReady, setModelReady] = useState(false);
  const [modelError, setModelError] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [detectionError, setDetectionError] = useState(null);
  const analyzingRef = useRef(false);

  // Load MediaPipe model on mount
  useEffect(() => {
    let cancelled = false;
    initFaceMesh({ onProgress: (p) => { if (!cancelled) setModelProgress(p); } })
      .then(() => { if (!cancelled) setModelReady(true); })
      .catch((err) => { if (!cancelled) setModelError(err.message || '模型加载失败'); });
    return () => { cancelled = true; };
  }, []);

  const handleCapture = (dataUrl) => {
    setCapturedImage(dataUrl);
    setDetectionError(null);
  };

  const handleRetake = () => {
    setCapturedImage(null);
    setDetectionError(null);
  };

  const handleAnalyze = useCallback(async () => {
    if (!capturedImage || !modelReady || analyzingRef.current) return;
    analyzingRef.current = true;
    setAnalyzing(true);
    setDetectionError(null);

    try {
      // Create an image element from the captured data URL
      const img = new Image();
      img.src = capturedImage;
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });

      const result = await detectFace(img);

      if (!result.success) {
        analyzingRef.current = false;
        setAnalyzing(false);
        if (result.error === 'no_face_detected') {
          setDetectionError('未检测到面部，请重新拍摄');
        } else if (result.error === 'multiple_faces_detected') {
          setDetectionError('检测到多张面孔，请确保只有一人在画面中');
        } else {
          setDetectionError('面部检测失败，请重新拍摄');
        }
        return;
      }

      // Navigate to result with image + landmarks
      onNavigate('result', { capturedImage, landmarks: result.landmarks });
    } catch (err) {
      analyzingRef.current = false;
      setAnalyzing(false);
      setDetectionError('分析出错: ' + (err.message || '未知错误'));
    }
  }, [capturedImage, modelReady, onNavigate]);

  const handleRetryModel = () => {
    setModelError(null);
    setModelProgress(0);
    initFaceMesh({ onProgress: (p) => setModelProgress(p) })
      .then(() => setModelReady(true))
      .catch((err) => setModelError(err.message || '模型加载失败'));
  };

  // Show model loading overlay
  if (!modelReady || modelError) {
    return <LoadingOverlay progress={modelProgress} error={modelError} onRetry={handleRetryModel} />;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      {/* Analyzing overlay during face detection */}
      {analyzing && (
        <LoadingOverlay progress={1} />
      )}

      <h2 className="text-2xl font-bold mb-4 text-yellow-400">
        {capturedImage ? '确认照片' : '拍照页面'}
      </h2>

      <div className="relative w-full max-w-md mx-auto">
        <Camera
          onCapture={handleCapture}
          capturedImage={capturedImage}
        />
        {!capturedImage && <FaceGuide />}
      </div>

      {/* Detection error message */}
      {detectionError && (
        <p className="mt-4 text-red-400 text-sm">{detectionError}</p>
      )}

      {capturedImage ? (
        <div className="flex gap-4 mt-6">
          <button
            onClick={handleRetake}
            className="bg-gray-700 hover:bg-gray-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            重拍
          </button>
          <button
            onClick={handleAnalyze}
            disabled={analyzing}
            className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-yellow-700 disabled:opacity-50 text-black font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            开始分析
          </button>
        </div>
      ) : (
        <p className="mt-4 text-gray-400 text-sm">点击下方按钮拍照</p>
      )}
    </div>
  );
}
