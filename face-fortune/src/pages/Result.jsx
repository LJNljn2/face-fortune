export default function Result({ onNavigate }) {
  return (
    <div className="flex flex-col items-center min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-4 text-yellow-400">面相分析结果</h2>
      <p className="text-gray-300 mb-8">结果展示 placeholder</p>
      <button
        onClick={() => onNavigate('landing')}
        className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-2 rounded-lg"
      >
        返回首页
      </button>
    </div>
  );
}
