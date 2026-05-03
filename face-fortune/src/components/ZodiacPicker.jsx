import { useState } from 'react';

const ZODIAC_SIGNS = [
  { key: 'rat', emoji: '🐀', label: '鼠' },
  { key: 'ox', emoji: '🐂', label: '牛' },
  { key: 'tiger', emoji: '🐅', label: '虎' },
  { key: 'rabbit', emoji: '🐇', label: '兔' },
  { key: 'dragon', emoji: '🐉', label: '龙' },
  { key: 'snake', emoji: '🐍', label: '蛇' },
  { key: 'horse', emoji: '🐴', label: '马' },
  { key: 'goat', emoji: '🐐', label: '羊' },
  { key: 'monkey', emoji: '🐒', label: '猴' },
  { key: 'rooster', emoji: '🐓', label: '鸡' },
  { key: 'dog', emoji: '🐕', label: '狗' },
  { key: 'pig', emoji: '🐖', label: '猪' },
];

const MONTHS = [
  '一月', '二月', '三月', '四月', '五月', '六月',
  '七月', '八月', '九月', '十月', '十一月', '十二月',
];

export default function ZodiacPicker({ onConfirm, onSkip }) {
  const [selectedZodiac, setSelectedZodiac] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(null);

  const handleConfirm = () => {
    onConfirm({ zodiac: selectedZodiac, birthMonth: selectedMonth });
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <h3 className="text-lg font-bold text-yellow-400 text-center mb-1">
        选择生肖（可选）
      </h3>
      <p className="text-gray-400 text-xs text-center mb-4">
        选择生肖和出生月份，让运势分析更精准
      </p>

      {/* Zodiac grid */}
      <div className="grid grid-cols-4 gap-2 mb-5">
        {ZODIAC_SIGNS.map((z) => (
          <button
            key={z.key}
            onClick={() => setSelectedZodiac(z.key)}
            className={`flex flex-col items-center py-2.5 rounded-lg border transition-all ${
              selectedZodiac === z.key
                ? 'border-yellow-400 bg-yellow-400/15 shadow-[0_0_8px_rgba(230,194,0,0.3)]'
                : 'border-gray-700 bg-gray-800/50 hover:border-gray-500'
            }`}
          >
            <span className="text-2xl leading-none">{z.emoji}</span>
            <span className={`text-xs mt-1 ${selectedZodiac === z.key ? 'text-yellow-300' : 'text-gray-400'}`}>
              {z.label}
            </span>
          </button>
        ))}
      </div>

      {/* Month selector */}
      <h4 className="text-sm font-semibold text-gray-300 mb-2">出生月份（可选）</h4>
      <div className="grid grid-cols-4 gap-1.5 mb-6">
        {MONTHS.map((m, i) => (
          <button
            key={i}
            onClick={() => setSelectedMonth(i + 1)}
            className={`py-1.5 rounded text-xs font-medium transition-all ${
              selectedMonth === i + 1
                ? 'bg-yellow-400/20 text-yellow-300 border border-yellow-400'
                : 'bg-gray-800/50 text-gray-400 border border-gray-700 hover:border-gray-500'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Action buttons */}
      <div className="flex gap-3">
        <button
          onClick={onSkip}
          className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 rounded-lg transition-colors"
        >
          跳过
        </button>
        <button
          onClick={handleConfirm}
          disabled={!selectedZodiac && !selectedMonth}
          className={`flex-1 font-semibold py-3 rounded-lg transition-colors ${
            selectedZodiac || selectedMonth
              ? 'bg-yellow-500 hover:bg-yellow-600 text-black'
              : 'bg-gray-600 text-gray-400 cursor-not-allowed'
          }`}
        >
          确认
        </button>
      </div>
    </div>
  );
}
