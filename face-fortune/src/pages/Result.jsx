import { useMemo } from 'react';
import PhotoAnnotator from '../components/PhotoAnnotator';
import RadarChart from '../components/RadarChart';
import FortuneReport from '../components/FortuneReport';
import { calculateUpperFeatures, calculateLowerFeatures, selectFortune } from '../lib/fortuneEngine';

export default function Result({ onNavigate, capturedImage, landmarks }) {
  const report = useMemo(() => {
    if (!landmarks?.length) return null;
    const upper = calculateUpperFeatures(landmarks);
    const lower = calculateLowerFeatures(landmarks);
    return selectFortune({ ...upper, ...lower });
  }, [landmarks]);

  if (!capturedImage || !landmarks || !report) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6">
        <p className="text-gray-300 mb-4">没有分析数据，请先拍照</p>
        <button
          onClick={() => onNavigate('capture')}
          className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-2 rounded-lg"
        >
          去拍照
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-6 px-4">
      <div className="max-w-md mx-auto space-y-6">
        {/* Annotated photo */}
        <PhotoAnnotator imageSrc={capturedImage} landmarks={landmarks} />

        {/* Radar chart */}
        <RadarChart scores={report.scores} />

        {/* Fortune report */}
        <FortuneReport features={report.features} summary={report.summary} />

        {/* Back button */}
        <div className="flex justify-center pt-2 pb-4">
          <button
            onClick={() => onNavigate('landing')}
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-2 rounded-lg"
          >
            返回首页
          </button>
        </div>
      </div>
    </div>
  );
}
