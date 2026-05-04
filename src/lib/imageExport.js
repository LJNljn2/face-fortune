import html2canvas from 'html2canvas';

/**
 * Capture a DOM element as a PNG data URL.
 * @param {HTMLElement} element
 * @returns {Promise<string>} data URL
 */
export async function captureElement(element) {
  const canvas = await html2canvas(element, {
    backgroundColor: '#111827', // gray-900
    scale: 2,
    useCORS: true,
    logging: false,
  });
  return canvas.toDataURL('image/png');
}

/**
 * Trigger a browser download of a data URL.
 * @param {string} dataUrl
 * @param {string} filename
 */
export function downloadImage(dataUrl, filename = 'face-fortune-report.png') {
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

/**
 * Share via Web Share API if available, otherwise download.
 * @param {string} dataUrl
 * @param {string} filename
 * @returns {Promise<'shared' | 'downloaded'>}
 */
export async function shareOrDownload(dataUrl, filename) {
  try {
    const response = await fetch(dataUrl);
    const blob = await response.blob();
    const file = new File([blob], filename, { type: 'image/png' });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        title: 'AI 面相大师',
        text: '看看我的面相分析结果！',
        files: [file],
      });
      return 'shared';
    }
  } catch {
    // Share cancelled or not supported — fall through
  }

  downloadImage(dataUrl, filename);
  return 'downloaded';
}
