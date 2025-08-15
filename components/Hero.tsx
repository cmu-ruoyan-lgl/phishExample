export function Hero() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            了解
            <span className="text-red-600">钓鱼攻击</span>
            <br />
            保护你的数字资产
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            通过这个交互式演示，学习区块链钓鱼攻击的工作原理，
            掌握识别和防范钓鱼攻击的关键技能。
            <span className="font-semibold text-red-600">
              记住：知识是最好的防护！
            </span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 max-w-sm">
              <h3 className="font-semibold text-red-800 mb-2">🎯 学习目标</h3>
              <ul className="text-sm text-red-700 space-y-1 text-left">
                <li>• 理解钓鱼攻击机制</li>
                <li>• 识别常见攻击手法</li>
                <li>• 掌握防范策略</li>
                <li>• 提高安全意识</li>
              </ul>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-sm">
              <h3 className="font-semibold text-blue-800 mb-2">🔒 安全承诺</h3>
              <ul className="text-sm text-blue-700 space-y-1 text-left">
                <li>• 仅测试网运行</li>
                <li>• 无真实资产风险</li>
                <li>• 纯教育目的</li>
                <li>• 开源透明</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
