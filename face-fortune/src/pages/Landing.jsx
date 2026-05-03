import ParticlesBg from '../components/ParticlesBg';

const steps = [
  { icon: '📷', label: '拍照', desc: '正面拍摄一张照片' },
  { icon: '🤖', label: 'AI 分析', desc: '智能识别面相特征' },
  { icon: '🔮', label: '查看结果', desc: '解读你的面相密码' },
];

export default function Landing({ onNavigate }) {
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

        <p className="text-gray-500 text-xs text-center mt-12 max-w-xs leading-relaxed">
          本结果仅供娱乐，基于计算机视觉算法的趣味分析，无科学依据，切勿当真
        </p>
      </div>
    </div>
  );
}
