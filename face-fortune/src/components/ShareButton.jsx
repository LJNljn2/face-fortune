import { useState } from 'react';
import { captureElement, shareOrDownload } from '../lib/imageExport';

const canShare = typeof navigator !== 'undefined' && navigator.canShare;

export default function ShareButton({ targetRef }) {
  const [exporting, setExporting] = useState(false);

  const handleShare = async () => {
    if (!targetRef.current || exporting) return;
    setExporting(true);
    try {
      const dataUrl = await captureElement(targetRef.current);
      await shareOrDownload(dataUrl);
    } catch {
      // Export failed silently — user can retry
    } finally {
      setExporting(false);
    }
  };

  return (
    <button
      onClick={handleShare}
      disabled={exporting}
      className="w-full bg-yellow-500 hover:bg-yellow-600 disabled:opacity-50 text-black font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
    >
      {exporting ? (
        <>
          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          正在生成图片...
        </>
      ) : (
        <>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
          </svg>
          {canShare ? '分享报告' : '保存报告'}
        </>
      )}
    </button>
  );
}
