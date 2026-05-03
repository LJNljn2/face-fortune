import {
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts';

const DIMENSION_LABELS = {
  wealth: '财运',
  career: '事业',
  love: '感情',
  health: '健康',
  relationships: '人际',
};

const DIMENSION_ORDER = ['wealth', 'career', 'love', 'health', 'relationships'];

export default function RadarChart({ scores }) {
  const data = DIMENSION_ORDER.map((key) => ({
    dimension: DIMENSION_LABELS[key],
    score: scores?.[key] ?? 50,
    fullMark: 100,
  }));

  return (
    <div className="w-full max-w-[280px] sm:max-w-xs mx-auto">
      <ResponsiveContainer width="100%" height={260}>
        <RechartsRadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="#444" />
          <PolarAngleAxis
            dataKey="dimension"
            tick={{ fill: '#f0f0f0', fontSize: 13 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: '#888', fontSize: 10 }}
            axisLine={false}
          />
          <Radar
            name="运势"
            dataKey="score"
            stroke="#e6c200"
            fill="#e6c200"
            fillOpacity={0.25}
            strokeWidth={2}
          />
        </RechartsRadarChart>
      </ResponsiveContainer>
      <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 mt-1 text-xs text-gray-400">
        {DIMENSION_ORDER.map((key) => (
          <span key={key}>
            {DIMENSION_LABELS[key]}{' '}
            <span className="text-yellow-400 font-semibold">{scores?.[key] ?? 50}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
