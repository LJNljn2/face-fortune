export default function Landing({ onNavigate }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <h1 className="text-4xl font-bold mb-4 text-yellow-400">AI 面相大师</h1>
      <p className="text-lg text-gray-300 mb-8">上传照片，AI 为你解读面相</p>
      <button
        onClick={() => onNavigate('capture')}
        className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 rounded-lg"
      >
        开始拍照
      </button>
    </div>
  );
}
