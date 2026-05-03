import { useEffect, useState } from 'react';

const TIPS = [
  'AI模型加载中，请稍候...',
  '正在准备面相识别引擎...',
  '加载面部特征分析模块...',
  '初始化深度学习模型...',
];

export default function LoadingOverlay({ progress, error, onRetry }) {
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTipIndex((i) => (i + 1) % TIPS.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  if (error) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm">
        <div className="w-16 h-16 mb-6 rounded-full bg-red-500/20 flex items-center justify-center">
          <span className="text-3xl">!</span>
        </div>
        <p className="text-red-400 text-lg mb-6">{error}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            重新加载
          </button>
        )}
      </div>
    );
  }

  const pct = Math.round((progress ?? 0) * 100);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm">
      {/* Spinner */}
      <div className="relative w-20 h-20 mb-8">
        <div className="absolute inset-0 rounded-full border-4 border-yellow-500/20" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-yellow-400 animate-spin" />
        <div className="absolute inset-3 rounded-full bg-yellow-500/10 flex items-center justify-center">
          <span className="text-yellow-400 text-xl font-bold">{pct}%</span>
        </div>
      </div>

      {/* Text */}
      <p className="text-white text-lg mb-2">正在加载AI模型...</p>
      <p className="text-gray-400 text-sm mb-6 transition-opacity duration-300">
        {TIPS[tipIndex]}
      </p>

      {/* Progress bar */}
      <div className="w-11/12 max-w-64 h-2 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-yellow-400 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
