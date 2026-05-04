import { useEffect } from 'react';
import { motion } from 'framer-motion';
import ParticlesBg from '../components/ParticlesBg';

const steps = [
  { icon: '📷', label: '拍照', desc: '正面拍摄一张照片' },
  { icon: '🤖', label: 'AI 分析', desc: '智能识别面相特征' },
  { icon: '🔮', label: '查看结果', desc: '解读你的面相密码' },
];

export default function Landing({ onNavigate }) {
  // Preload MediaPipe assets as early as possible
  useEffect(() => {
    const assets = [
      '/mediapipe/face_landmarker.task',
      'https://unpkg.com/@mediapipe/tasks-vision@0.10.35/wasm/vision_wasm_internal.wasm',
    ];
    assets.forEach((href) => {
      if (document.querySelector(`link[href="${href}"]`)) return;
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'fetch';
      link.crossOrigin = '';
      link.href = href;
      document.head.appendChild(link);
    });
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <ParticlesBg />

      <div className="relative z-10 flex flex-col items-center px-6 py-12 max-w-md w-full">
        <h1 className="text-4xl sm:text-5xl font-bold mb-3 text-yellow-400 text-center">
          AI 面相大师
        </h1>
        <p className="text-gray-300 text-base sm:text-lg mb-6 sm:mb-10 text-center">
          上传照片，AI 为你解读面相
        </p>

        <div className="flex items-start justify-between w-full mb-8 sm:mb-12 px-2">
          {steps.map((s, i) => (
            <div key={i} className="flex flex-col items-center flex-1">
              <span className="text-3xl mb-2">{s.icon}</span>
              <span className="text-yellow-400 font-semibold text-sm mb-1">{s.label}</span>
              <span className="text-gray-400 text-xs text-center leading-tight">{s.desc}</span>
              {i < steps.length - 1 && (
                <span className="hidden sm:block absolute" />
              )}
            </div>
          ))}
        </div>

        <button
          onClick={() => onNavigate('capture')}
          className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold text-lg px-10 sm:px-12 py-4 rounded-full shadow-lg shadow-yellow-500/30 transition-transform hover:scale-105 animate-pulse"
        >
          开始拍照
        </button>

        {/* Disclaimer & Privacy */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-6 px-5 py-4 rounded-xl w-full max-w-xs"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <p style={{
            color: '#f59e0b',
            fontSize: '0.8rem',
            fontWeight: '700',
            marginBottom: '8px',
            lineHeight: 1.6,
          }}>
            ⚠️ 免责声明
          </p>
          <p className="text-gray-400 text-xs leading-relaxed mb-2">
            本应用仅供娱乐，不构成任何命运或性格的真实判断。请<strong className="text-gray-200">相信科学，切勿封建迷信</strong>。
          </p>
          <p className="text-gray-500 text-xs leading-relaxed mb-3">
            🔒 所有分析均在浏览器本地完成，<strong className="text-gray-300">照片不会上传至任何服务器</strong>，请放心使用。
          </p>
          <p className="text-gray-600 text-xs text-center">
            Made with 💜 by <span className="text-purple-400 font-semibold">莞外校草 Leo&nbsp;nan</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
