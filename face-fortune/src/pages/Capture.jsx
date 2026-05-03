import { useState } from 'react';
import Camera from '../components/Camera';
import FaceGuide from '../components/FaceGuide';
import ZodiacPicker from '../components/ZodiacPicker';

export default function Capture({ onNavigate }) {
  const [capturedImage, setCapturedImage] = useState(null);

  const handleCapture = (dataUrl) => {
    setCapturedImage(dataUrl);
  };

  const handleRetake = () => {
    setCapturedImage(null);
  };

  const proceedToAnalysis = (zodiacData) => {
    onNavigate('analyzing', { capturedImage, zodiacData: zodiacData || null });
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
        <div className="w-full max-w-md mx-auto mt-6 space-y-4">
          <div className="flex justify-center">
            <button
              onClick={handleRetake}
              className="bg-gray-700 hover:bg-gray-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors text-sm"
            >
              重拍
            </button>
          </div>

          <ZodiacPicker
            onConfirm={(data) => proceedToAnalysis(data)}
            onSkip={() => proceedToAnalysis(null)}
          />
        </div>
      ) : (
        <p className="mt-4 text-gray-400 text-sm">点击下方按钮拍照</p>
      )}
    </div>
  );
}
