import { useEffect, useRef, useState } from 'react';

export default function Camera({ onStreamReady, facingMode = 'user' }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [error, setError] = useState(null);
  const [currentFacing, setCurrentFacing] = useState(facingMode);

  useEffect(() => {
    let cancelled = false;

    async function startCamera() {
      setError(null);

      // Stop any existing stream
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: currentFacing, width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });

        if (cancelled) {
          stream.getTracks().forEach(t => t.stop());
          return;
        }

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        onStreamReady?.(stream);
      } catch (err) {
        if (cancelled) return;
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
          setError('摄像头权限被拒绝，请在浏览器设置中允许摄像头访问');
        } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
          setError('未检测到摄像头设备');
        } else {
          setError('无法启动摄像头: ' + err.message);
        }
      }
    }

    startCamera();

    return () => {
      cancelled = true;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
        streamRef.current = null;
      }
    };
  }, [currentFacing, onStreamReady]);

  const toggleFacing = () => {
    setCurrentFacing(prev => (prev === 'user' ? 'environment' : 'user'));
  };

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center bg-gray-900 rounded-lg p-8 text-center">
        <div className="text-red-400 text-lg mb-4">{error}</div>
        <button
          onClick={() => setCurrentFacing(prev => prev)}
          className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-2 rounded-lg"
        >
          重试
        </button>
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-md mx-auto">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full rounded-lg bg-black"
      />
      <button
        onClick={toggleFacing}
        className="absolute top-3 right-3 bg-black/50 hover:bg-black/70 text-white rounded-full w-10 h-10 flex items-center justify-center"
        title="切换摄像头"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </button>
    </div>
  );
}
