import { useState } from 'react';
import Camera from '../components/Camera';
import FaceGuide from '../components/FaceGuide';

export default function Capture({ onNavigate }) {
  const [capturedImage, setCapturedImage] = useState(null);

  const handleCapture = (dataUrl) => {
    setCapturedImage(dataUrl);
  };

  const handleRetake = () => {
    setCapturedImage(null);
  };

  const handleAnalyze = () => {
    if (!capturedImage) return;
    onNavigate('analyzing', { capturedImage });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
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
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 rounded-lg transition-colors"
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
