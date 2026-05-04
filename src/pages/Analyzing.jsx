import { useEffect, useRef, useState } from 'react';
import { detectFace, initFaceMesh } from '../lib/mediapipe';

const TIPS = [
  '正在分析您的面相特征...',
  '正在计算五官比例...',
  '正在解读面相密码...',
  '正在生成专属运势...',
  '正在匹配古典相术...',
  '正在分析财运走势...',
  '正在评估事业运势...',
  '正在解读感情运势...',
];

function ScanningFace() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const size = 240;
    canvas.width = size;
    canvas.height = size;
    let frame;
    let start = null;

    const cx = size / 2;
    const cy = size / 2;

    function draw(ts) {
      if (!start) start = ts;
      const elapsed = (ts - start) / 1000;

      ctx.clearRect(0, 0, size, size);

      // Outer ring pulse
      const pulse = 0.5 + 0.5 * Math.sin(elapsed * 2);
      ctx.beginPath();
      ctx.arc(cx, cy, 105, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(230, 194, 0, ${0.1 + pulse * 0.15})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Rotating outer dashes
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(elapsed * 0.5);
      ctx.beginPath();
      ctx.arc(0, 0, 100, 0, Math.PI * 1.3);
      ctx.strokeStyle = 'rgba(230, 194, 0, 0.4)';
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 10]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Face outline
      ctx.beginPath();
      ctx.ellipse(cx, cy - 5, 55, 70, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(230, 194, 0, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Eyes
      const eyeY = cy - 15;
      ctx.beginPath();
      ctx.ellipse(cx - 22, eyeY, 12, 6, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(230, 194, 0, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx + 22, eyeY, 12, 6, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Eyebrows
      ctx.beginPath();
      ctx.moveTo(cx - 35, eyeY - 14);
      ctx.quadraticCurveTo(cx - 22, eyeY - 20, cx - 10, eyeY - 14);
      ctx.strokeStyle = 'rgba(230, 194, 0, 0.4)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + 10, eyeY - 14);
      ctx.quadraticCurveTo(cx + 22, eyeY - 20, cx + 35, eyeY - 14);
      ctx.stroke();

      // Nose
      ctx.beginPath();
      ctx.moveTo(cx, eyeY + 5);
      ctx.lineTo(cx, cy + 15);
      ctx.lineTo(cx - 10, cy + 20);
      ctx.strokeStyle = 'rgba(230, 194, 0, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Mouth
      ctx.beginPath();
      ctx.moveTo(cx - 16, cy + 32);
      ctx.quadraticCurveTo(cx, cy + 40, cx + 16, cy + 32);
      ctx.strokeStyle = 'rgba(230, 194, 0, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Scanning beam - sweeps up and down
      const scanY = cy - 70 + (140 * ((elapsed * 0.4) % 1));
      const gradient = ctx.createLinearGradient(cx - 60, scanY - 8, cx + 60, scanY + 8);
      gradient.addColorStop(0, 'rgba(230, 194, 0, 0)');
      gradient.addColorStop(0.3, 'rgba(230, 194, 0, 0.5)');
      gradient.addColorStop(0.5, 'rgba(230, 194, 0, 0.8)');
      gradient.addColorStop(0.7, 'rgba(230, 194, 0, 0.5)');
      gradient.addColorStop(1, 'rgba(230, 194, 0, 0)');
      ctx.beginPath();
      ctx.moveTo(cx - 55, scanY - 4);
      ctx.lineTo(cx + 55, scanY - 4);
      ctx.lineTo(cx + 55, scanY + 4);
      ctx.lineTo(cx - 55, scanY + 4);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();

      // Corner brackets
      const inset = 15;
      const bracketSize = 20;
      const corners = [
        [inset, inset, 1, 1],
        [size - inset, inset, -1, 1],
        [inset, size - inset, 1, -1],
        [size - inset, size - inset, -1, -1],
      ];
      corners.forEach(([x, y, dx, dy]) => {
        ctx.beginPath();
        ctx.moveTo(x, y + dy * bracketSize);
        ctx.lineTo(x, y);
        ctx.lineTo(x + dx * bracketSize, y);
        ctx.strokeStyle = `rgba(230, 194, 0, ${0.5 + pulse * 0.3})`;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.stroke();
      });

      // Dots at feature points, pulsing
      const dots = [
        [cx - 22, eyeY], [cx + 22, eyeY],
        [cx, cy + 20],
        [cx - 16, cy + 32], [cx + 16, cy + 32],
      ];
      dots.forEach(([dx, dy]) => {
        const dotPulse = 2 + Math.sin(elapsed * 3 + dx) * 1;
        ctx.beginPath();
        ctx.arc(dx, dy, dotPulse, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(230, 194, 0, ${0.5 + pulse * 0.3})`;
        ctx.fill();
      });

      frame = requestAnimationFrame(draw);
    }

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={240}
      height={240}
      className="w-48 h-48 sm:w-60 sm:h-60"
    />
  );
}

export default function Analyzing({ onNavigate, capturedImage, zodiacData }) {
  const [tipIndex, setTipIndex] = useState(0);
  const [error, setError] = useState(null);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTipIndex((i) => (i + 1) % TIPS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!capturedImage) return;

    let cancelled = false;

    async function analyze() {
      try {
        // Step 1: Initialize the face landmarker model (loads WASM + ~20MB model from CDN)
        setLoadingProgress(0.1);
        await initFaceMesh({
          delegate: 'AUTO',
          onProgress: (p) => {
            if (!cancelled) setLoadingProgress(0.1 + p * 0.6);
          },
        });
        if (cancelled) return;

        // Step 2: Load the captured image
        setLoadingProgress(0.7);
        const img = new Image();
        img.src = capturedImage;
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
        });
        if (cancelled) return;

        // Step 3: Run face detection
        setLoadingProgress(0.8);
        const result = await detectFace(img);
        if (cancelled) return;

        if (!result.success) {
          if (result.error === 'no_face_detected') {
            setError('未检测到面部，请重新拍摄');
          } else if (result.error === 'multiple_faces_detected') {
            setError('检测到多张面孔，请确保只有一人在画面中');
          } else {
            setError('面部检测失败，请重新拍摄');
          }
          return;
        }

        setLoadingProgress(1);
        onNavigate('result', { capturedImage, landmarks: result.landmarks, zodiacData });
      } catch (err) {
        if (!cancelled) {
          setError('分析出错: ' + (err.message || '未知错误'));
        }
      }
    }

    analyze();
    return () => { cancelled = true; };
  }, [capturedImage, onNavigate, zodiacData]);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 p-6">
        <div className="w-16 h-16 mb-6 rounded-full bg-red-500/20 flex items-center justify-center">
          <span className="text-red-400 text-3xl">!</span>
        </div>
        <p className="text-red-400 text-lg mb-6">{error}</p>
        <button
          onClick={() => onNavigate('capture')}
          className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          重新拍摄
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 p-6">
      <ScanningFace />
      <h2 className="text-2xl font-bold text-yellow-400 mt-6 mb-2">
        AI 面相分析中
      </h2>
      <p className="text-gray-400 text-sm transition-opacity duration-500" key={tipIndex}>
        {TIPS[tipIndex]}
      </p>
      <div className="mt-8 w-40 sm:w-48 h-1 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-yellow-400 rounded-full transition-all duration-500"
          style={{
            width: `${Math.max(10, loadingProgress * 100)}%`,
          }}
        />
      </div>
    </div>
  );
}
