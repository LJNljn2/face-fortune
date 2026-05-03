const GRADIENT_LABELS = {
  high: '上佳',
  medium: '中等',
  low: '平稳',
};

const GRADIENT_COLORS = {
  high: 'text-yellow-400',
  medium: 'text-blue-400',
  low: 'text-gray-400',
};

const FEATURE_ORDER = [
  'forehead',
  'browGap',
  'browShape',
  'eyeArea',
  'nose',
  'temple',
  'chin',
  'mouthShape',
  'faceShape',
];

export default function FortuneReport({ features, summary }) {
  const orderedFeatures = FEATURE_ORDER.filter((key) => features?.[key]?.message);

  return (
    <div className="w-full max-w-md mx-auto space-y-4 pb-8">
      {/* Overall summary */}
      {summary && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
          <h3 className="text-yellow-400 font-bold text-base mb-2">综合运势</h3>
          <p className="text-gray-200 text-sm leading-relaxed">{summary}</p>
        </div>
      )}

      {/* Per-feature sections */}
      {orderedFeatures.map((key) => {
        const feat = features[key];
        const { meta, gradient, message, shape } = feat;
        return (
          <div
            key={key}
            className="bg-white/5 border border-white/10 rounded-lg p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-white font-semibold text-sm">
                {meta?.name}
                <span className="text-gray-400 font-normal ml-1.5">
                  ({meta?.label})
                </span>
                {shape && (
                  <span className="text-gray-500 text-xs ml-2">
                    · {shape === 'round' ? '圆脸' : shape === 'square' ? '方脸' : shape === 'oval' ? '鹅蛋脸' : '长脸'}
                  </span>
                )}
              </h4>
              <span className={`text-xs font-medium ${GRADIENT_COLORS[gradient]}`}>
                {GRADIENT_LABELS[gradient]}
              </span>
            </div>
            {message?.classical && (
              <p className="text-yellow-300/90 text-sm italic mb-1.5">
                「{message.classical}」
              </p>
            )}
            {message?.modern && (
              <p className="text-gray-300 text-sm leading-relaxed">
                {message.modern}
              </p>
            )}
          </div>
        );
      })}

      {/* Disclaimer */}
      <p className="text-gray-500 text-xs text-center leading-relaxed pt-4">
        本结果仅供娱乐，基于计算机视觉算法的趣味分析，无科学依据，切勿当真
      </p>

      {/* Blessing */}
      <p className="text-yellow-500/60 text-xs text-center leading-relaxed">
        制作者莞外校草leo nan祝大家恭喜发财，万事如意！
      </p>
    </div>
  );
}
