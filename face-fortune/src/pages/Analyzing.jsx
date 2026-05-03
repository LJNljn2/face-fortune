export default function Analyzing({ onNavigate }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-4 text-yellow-400">正在分析...</h2>
      <p className="text-gray-300 mb-8">正在分析您的面相特征</p>
      <button
        onClick={() => onNavigate('result')}
        className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-2 rounded-lg"
      >
        查看结果 (Dev)
      </button>
    </div>
  );
}
