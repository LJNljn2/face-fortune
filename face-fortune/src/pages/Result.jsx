import { useMemo, useRef } from 'react';
import PhotoAnnotator from '../components/PhotoAnnotator';
import RadarChart from '../components/RadarChart';
import FortuneReport from '../components/FortuneReport';
import ShareButton from '../components/ShareButton';
import { calculateUpperFeatures, calculateLowerFeatures, selectFortune } from '../lib/fortuneEngine';
import { estimateAgeGroup } from '../lib/ageEstimator';
import { getZodiacFortune } from '../data/zodiacFortune';

const ZODIAC_EMOJI = {
  rat: '🐀', ox: '🐂', tiger: '🐅', rabbit: '🐇',
  dragon: '🐉', snake: '🐍', horse: '🐴', goat: '🐐',
  monkey: '🐒', rooster: '🐓', dog: '🐕', pig: '🐖',
};

export default function Result({ onNavigate, capturedImage, landmarks, zodiacData }) {
  const reportRef = useRef(null);
  const zodiac = useMemo(() => {
    if (!zodiacData?.zodiac) return null;
    return getZodiacFortune(zodiacData.zodiac);
  }, [zodiacData]);

  const report = useMemo(() => {
    if (!landmarks?.length) return null;
    const upper = calculateUpperFeatures(landmarks);
    const lower = calculateLowerFeatures(landmarks);
    const { group: ageGroup, stageText } = estimateAgeGroup(landmarks);
    const faceReport = selectFortune({ ...upper, ...lower }, ageGroup);

    // Blend zodiac scores into face scores (70% face, 30% zodiac)
    if (zodiac) {
      const blended = { ...faceReport.scores };
      for (const key of Object.keys(blended)) {
        blended[key] = Math.round(faceReport.scores[key] * 0.7 + zodiac.scores[key] * 0.3);
      }
      return { ...faceReport, scores: blended, stageText };
    }

    return { ...faceReport, stageText };
  }, [landmarks, zodiac]);

  if (!capturedImage || !landmarks || !report) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6">
        <p className="text-gray-300 mb-4">没有分析数据，请先拍照</p>
        <button
          onClick={() => onNavigate('capture')}
          className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-lg"
        >
          去拍照
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-6 px-4">
      <div className="max-w-md mx-auto space-y-6">
        <div ref={reportRef} className="space-y-6 bg-gray-900 p-1">
          {/* Annotated photo */}
          <PhotoAnnotator imageSrc={capturedImage} landmarks={landmarks} />

          {/* Radar chart */}
          <RadarChart scores={report.scores} />

          {/* Subtle life-stage hint */}
          {report.stageText && (
            <p className="text-center text-yellow-400/40 text-xs italic">
              {report.stageText}
            </p>
          )}

          {/* Zodiac fortune section */}
          {zodiac && (
            <div className="bg-white/5 border border-yellow-500/20 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{ZODIAC_EMOJI[zodiacData.zodiac] || ''}</span>
                <h3 className="text-yellow-400 font-bold text-base">
                  {zodiac.label} · {zodiac.element}相
                </h3>
                {zodiacData.birthMonth && (
                  <span className="text-gray-500 text-xs shrink-0">出生月份: {zodiacData.birthMonth}月</span>
                )}
              </div>
              <p className="text-gray-200 text-sm leading-relaxed mb-2">{zodiac.fortune}</p>
              <p className="text-gray-400 text-xs italic">{zodiac.tip}</p>
            </div>
          )}

          {/* Fortune report */}
          <FortuneReport features={report.features} summary={report.summary} />

          {/* App watermark for exported image */}
          <p className="text-center text-yellow-500/30 text-[10px] pt-2">
            ✦ AI 面相大师 ✦
          </p>
        </div>

        {/* Share / export button */}
        <ShareButton targetRef={reportRef} />

        {/* Back button */}
        <div className="flex justify-center pt-2 pb-[max(1rem,env(safe-area-inset-bottom,0))]">
          <button
            onClick={() => onNavigate('landing')}
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-lg"
          >
            返回首页
          </button>
        </div>
      </div>
    </div>
  );
}
