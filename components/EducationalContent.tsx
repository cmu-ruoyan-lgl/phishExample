export function EducationalContent() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            深入了解钓鱼攻击
          </h2>
          <p className="text-xl text-gray-600">
            学习如何识别和防范区块链钓鱼攻击
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* 攻击原理 */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-xl font-semibold text-red-800 mb-3">
              攻击原理
            </h3>
            <p className="text-red-700 text-sm leading-relaxed">
              攻击者创建虚假的DeFi界面，诱导用户连接钱包并"存款"，
              实际资金被转移到攻击者控制的合约中，用户失去资金控制权。
            </p>
          </div>
          
          {/* 常见手法 */}
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🚨</span>
            </div>
            <h3 className="text-xl font-semibold text-orange-800 mb-3">
              常见手法
            </h3>
            <ul className="text-orange-700 text-sm space-y-2">
              <li>• 虚假DeFi协议</li>
              <li>• 钓鱼网站</li>
              <li>• 恶意智能合约</li>
              <li>• 社交工程攻击</li>
            </ul>
          </div>
          
          {/* 防范策略 */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🛡️</span>
            </div>
            <h3 className="text-xl font-semibold text-green-800 mb-3">
              防范策略
            </h3>
            <ul className="text-green-700 text-sm space-y-2">
              <li>• 验证合约地址</li>
              <li>• 检查代码审计</li>
              <li>• 小额测试交易</li>
              <li>• 使用知名平台</li>
            </ul>
          </div>
        </div>
        
        {/* 详细说明 */}
        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              如何识别钓鱼攻击
            </h3>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-xs font-bold">1</span>
                <p>检查URL地址，确保是官方网站</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-xs font-bold">2</span>
                <p>验证智能合约地址和代码</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-xs font-bold">3</span>
                <p>查看项目团队背景和社区评价</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-xs font-bold">4</span>
                <p>警惕过高的收益率承诺</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              安全最佳实践
            </h3>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs font-bold">1</span>
                <p>使用硬件钱包存储大额资产</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs font-bold">2</span>
                <p>启用多签名功能</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs font-bold">3</span>
                <p>定期更新钱包软件</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs font-bold">4</span>
                <p>学习区块链安全知识</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
