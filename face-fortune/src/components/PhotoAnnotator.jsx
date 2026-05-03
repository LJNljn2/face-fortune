import { useEffect, useRef } from 'react';

// Face region definitions with landmark indices and display colors
const REGIONS = [
  {
    key: 'forehead',
    label: '天庭',
    color: '#e6c200',
    // Upper face: brow line → estimated upper forehead
    getPoints: (lm) => [
      lm[103], lm[70], lm[10], lm[300], lm[334],
      { x: lm[284].x, y: lm[284].y - (lm[10].y - lm[168].y) * 0.4 },
      { x: lm[54].x, y: lm[54].y - (lm[10].y - lm[168].y) * 0.4 },
    ],
  },
  {
    key: 'brows',
    label: '印堂/兄弟宫',
    color: '#4ade80',
    getPoints: (lm) => [
      lm[70], lm[105], lm[107], lm[55], lm[65],
      lm[285], lm[334], lm[300],
    ],
  },
  {
    key: 'leftEye',
    label: '田宅宫(左)',
    color: '#60a5fa',
    getPoints: (lm) => [
      lm[33], lm[160], lm[159], lm[158], lm[133],
      lm[153], lm[145], lm[144],
    ],
  },
  {
    key: 'rightEye',
    label: '田宅宫(右)',
    color: '#60a5fa',
    getPoints: (lm) => [
      lm[263], lm[387], lm[386], lm[385], lm[362],
      lm[380], lm[374], lm[373],
    ],
  },
  {
    key: 'nose',
    label: '财帛宫',
    color: '#f97316',
    getPoints: (lm) => [
      lm[168], lm[6], lm[197], lm[195], lm[5],
      lm[4], lm[1], lm[2], lm[98], lm[327],
    ],
  },
  {
    key: 'mouth',
    label: '口部',
    color: '#f472b6',
    getPoints: (lm) => [
      lm[61], lm[185], lm[40], lm[37], lm[0],
      lm[267], lm[269], lm[291], lm[409],
      lm[270], lm[287], lm[410], lm[322],
      lm[308], lm[324], lm[318],
    ],
  },
  {
    key: 'chin',
    label: '福德宫',
    color: '#a78bfa',
    getPoints: (lm) => [
      lm[172], lm[58], lm[132], lm[93], lm[234],
      lm[127], lm[162], lm[21], lm[54],
      lm[103], lm[67], lm[109], lm[10],
      lm[338], lm[297], lm[332], lm[284],
      lm[454], lm[356], lm[389], lm[251], lm[283],
    ],
  },
];

export default function PhotoAnnotator({ imageSrc, landmarks }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!imageSrc || !landmarks?.length) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      // Draw the photo
      ctx.drawImage(img, 0, 0);

      // Draw each face region annotation
      REGIONS.forEach((region) => {
        const pts = region.getPoints(landmarks);
        if (pts.length < 3) return;

        const scaled = pts.map((p) => ({
          x: p.x * canvas.width,
          y: p.y * canvas.height,
        }));

        // Semi-transparent fill
        ctx.beginPath();
        ctx.moveTo(scaled[0].x, scaled[0].y);
        for (let i = 1; i < scaled.length; i++) {
          ctx.lineTo(scaled[i].x, scaled[i].y);
        }
        ctx.closePath();
        ctx.fillStyle = region.color + '30';
        ctx.fill();
        ctx.strokeStyle = region.color;
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      // Draw landmark dots
      REGIONS.forEach((region) => {
        region.getPoints(landmarks).forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x * canvas.width, p.y * canvas.height, 2, 0, Math.PI * 2);
          ctx.fillStyle = region.color;
          ctx.fill();
        });
      });
    };

    img.src = imageSrc;
  }, [imageSrc, landmarks]);

  return (
    <div className="relative w-full max-w-md mx-auto">
      <canvas
        ref={canvasRef}
        className="w-full h-auto rounded-lg"
      />
      {/* Legend */}
      <div className="flex flex-wrap gap-2 mt-3 justify-center">
        {REGIONS.map((r) => (
          <span key={r.key} className="flex items-center gap-1 text-xs text-gray-300">
            <span
              className="inline-block w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: r.color }}
            />
            {r.label}
          </span>
        ))}
      </div>
    </div>
  );
}
