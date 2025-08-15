export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* 项目信息 */}
          <div className="col-span-2">
            <h3 className="text-lg font-semibold mb-4">Phish Example</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              这是一个区块链安全教育演示项目，旨在帮助用户了解钓鱼攻击的原理和防范方法。
              通过交互式体验，提高用户的区块链安全意识。
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                GitHub
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Twitter
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Discord
              </a>
            </div>
          </div>
          
          {/* 快速链接 */}
          <div>
            <h4 className="text-md font-semibold mb-4">快速链接</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  关于项目
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  工作原理
                </a>
              </li>
              <li>
                <a href="#prevention" className="hover:text-white transition-colors">
                  防范方法
                </a>
              </li>
              <li>
                <a href="#resources" className="hover:text-white transition-colors">
                  学习资源
                </a>
              </li>
            </ul>
          </div>
          
          {/* 联系方式 */}
          <div>
            <h4 className="text-md font-semibold mb-4">联系我们</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="mailto:contact@phish-example.com" className="hover:text-white transition-colors">
                  contact@phish-example.com
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  提交Issue
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  贡献代码
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        {/* 底部信息 */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-gray-400 mb-4 md:mb-0">
              © 2024 Phish Example. 保留所有权利。
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">
                隐私政策
              </a>
              <a href="#" className="hover:text-white transition-colors">
                使用条款
              </a>
              <a href="#" className="hover:text-white transition-colors">
                免责声明
              </a>
            </div>
          </div>
        </div>
        
        {/* 重要提醒 */}
        <div className="mt-8 p-4 bg-red-900/20 border border-red-800 rounded-lg">
          <div className="flex items-start space-x-3">
            <span className="text-red-400 text-lg">⚠️</span>
            <div className="text-sm text-red-200">
              <p className="font-medium mb-1">重要提醒</p>
              <p>
                本项目仅用于区块链安全教育目的，不涉及真实资产。
                请勿在主网或任何生产环境中使用本项目的智能合约。
                使用者应自行承担使用风险，开发者不对任何损失负责。
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
