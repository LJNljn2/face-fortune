import { useEffect, useRef } from 'react';

export default function FaceGuide({ visible = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!visible) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let frame;
    let start = null;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const rx = canvas.width * 0.32;
    const ry = canvas.height * 0.42;

    function draw(ts) {
      if (!start) start = ts;
      const elapsed = (ts - start) / 1000;
      const pulse = 0.5 + 0.5 * Math.sin(elapsed * 2 * Math.PI * 0.8);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Outer glow
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx + 4, ry + 4, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(230, 194, 0, ${0.15 + pulse * 0.15})`;
      ctx.lineWidth = 6;
      ctx.stroke();

      // Main ellipse
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(230, 194, 0, ${0.4 + pulse * 0.3})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.lineDashOffset = -elapsed * 30;
      ctx.stroke();
      ctx.setLineDash([]);

      // Corner accents
      const corners = [
        [cx - rx * 0.85, cy - ry * 0.85, 1, 1],
        [cx + rx * 0.85, cy - ry * 0.85, -1, 1],
        [cx - rx * 0.85, cy + ry * 0.85, 1, -1],
        [cx + rx * 0.85, cy + ry * 0.85, -1, -1],
      ];

      corners.forEach(([x, y, dx, dy]) => {
        ctx.beginPath();
        ctx.moveTo(x, y + dy * 18);
        ctx.lineTo(x, y);
        ctx.lineTo(x + dx * 18, y);
        ctx.strokeStyle = `rgba(230, 194, 0, ${0.7 + pulse * 0.3})`;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.stroke();
      });

      frame = requestAnimationFrame(draw);
    }

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
      <canvas
        ref={canvasRef}
        width={320}
        height={420}
        className="w-full h-full"
      />
      <div className="absolute bottom-[12%] text-center">
        <p className="text-yellow-300/90 text-sm font-medium tracking-wide drop-shadow-lg">
          请保持正面，光线充足
        </p>
      </div>
    </div>
  );
}
