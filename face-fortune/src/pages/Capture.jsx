import Camera from '../components/Camera';
import FaceGuide from '../components/FaceGuide';

export default function Capture({ onNavigate }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-4 text-yellow-400">拍照页面</h2>
      <div className="relative w-full max-w-md mx-auto">
        <Camera />
        <FaceGuide />
      </div>
      <button
        onClick={() => onNavigate('analyzing')}
        className="mt-4 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-2 rounded-lg"
      >
        开始分析
      </button>
    </div>
  );
}
