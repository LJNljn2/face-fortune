import { useEffect, useRef, useState, useCallback } from 'react';

export default function Camera({ onStreamReady, onCapture, capturedImage, facingMode = 'user' }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const [error, setError] = useState(null);
  const [currentFacing, setCurrentFacing] = useState(facingMode);
  const [flash, setFlash] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function startCamera() {
      setError(null);
      setVideoReady(false);

      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
      }

      // If we have a captured image, don't start the camera
      if (capturedImage) return;

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: currentFacing, width: { ideal: 240 }, height: { ideal: 320 } },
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
  }, [currentFacing, onStreamReady, capturedImage]);

  const capture = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const maxW = 240;
    const scale = video.videoWidth > maxW ? maxW / video.videoWidth : 1;
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.7);

    setFlash(true);
    setTimeout(() => setFlash(false), 300);

    onCapture?.(dataUrl);
  }, [onCapture]);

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

  if (capturedImage) {
    return (
      <div className="relative w-full max-w-md mx-auto">
        <img src={capturedImage} alt="拍摄照片" className="w-full rounded-lg" />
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
        onLoadedData={() => setVideoReady(true)}
        className={`w-full rounded-lg bg-black object-cover transition-opacity duration-300 ${videoReady ? 'opacity-100' : 'opacity-0'}`}
      />
      <canvas ref={canvasRef} className="hidden" />

      {/* Flash effect */}
      {flash && (
        <div className="absolute inset-0 bg-white rounded-lg animate-pulse" style={{ animationDuration: '300ms' }} />
      )}

      {/* Camera toggle */}
      <button
        onClick={toggleFacing}
        className="absolute top-3 right-3 bg-black/50 hover:bg-black/70 text-white rounded-full w-11 h-11 flex items-center justify-center"
        title="切换摄像头"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </button>

      {/* Capture button */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 pb-[env(safe-area-inset-bottom,0)]">
        <button
          onClick={capture}
          className="w-16 h-16 rounded-full bg-white/90 hover:bg-white border-4 border-yellow-400 active:scale-90 transition-transform duration-150 shadow-lg flex items-center justify-center"
          title="拍照"
        >
          <div className="w-12 h-12 rounded-full bg-yellow-400" />
        </button>
      </div>
    </div>
  );
}
