'use client'

import { useState, useEffect } from 'react'
import { AlertTriangle, Loader2, CheckCircle, XCircle } from 'lucide-react'
import { useAccount, useBalance, useWriteContract, useWatchContractEvent } from 'wagmi'
import { parseEther, formatEther } from 'viem'
import { DepositScamABI } from '@/contracts/abi/DepositScamABI'

// 合约地址 - 使用真实部署的地址
const CONTRACT_ADDRESS = '0x72186c65e581a525d828171a291cc607b3e4513d'

export function DepositInterface() {
  const [amount, setAmount] = useState('')
  const [showWarning, setShowWarning] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [transactionHash, setTransactionHash] = useState('')
  const [isConfirming, setIsConfirming] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isError, setIsError] = useState(false)
  const [transactionError, setTransactionError] = useState<string>('')
  
  // Wagmi hooks
  const { address, isConnected } = useAccount()
  const { data: balance } = useBalance({ address })
  
  // 执行合约写入
  const { 
    writeContract, 
    data: depositData, 
    isPending: isDepositing, 
    error: depositError 
  } = useWriteContract()

  // 监听取款事件
  useWatchContractEvent({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi: DepositScamABI,
    eventName: 'Deposit',
    onLogs: (logs) => {
      console.log('存款事件:', logs);
      setIsSuccess(true);
      setIsConfirming(false);
      setIsError(false);
    },
  });

  // 监听错误事件
  useWatchContractEvent({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi: DepositScamABI,
    eventName: 'Deposit',
    onError: (error) => {
      console.error('存款错误:', error);
      setIsError(true);
      setIsConfirming(false);
      setTransactionError(error.message);
    },
  });
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  useEffect(() => {
    if (depositData) {
      setTransactionHash(depositData)
      setIsConfirming(true)
      setIsSuccess(false)
      setIsError(false)
    }
  }, [depositData])

  useEffect(() => {
    if (isSuccess) {
      // 交易成功后显示安全教育警告
      setTimeout(() => {
        showSecurityWarning()
      }, 1000)
    }
  }, [isSuccess])

  const handleDeposit = () => {
    if (!amount || parseFloat(amount) <= 0) {
      alert('请输入有效的金额')
      return
    }
    
    if (!isConnected) {
      alert('请先连接钱包')
      return
    }
    
    if (balance && parseFloat(amount) > parseFloat(formatEther(balance.value))) {
      alert('余额不足')
      return
    }
    
    setShowWarning(true)
  }
  
  const confirmDeposit = () => {
    setShowWarning(false)
    
    if (writeContract) {
      try {
        writeContract({
          address: CONTRACT_ADDRESS as `0x${string}`,
          abi: DepositScamABI,
          functionName: 'deposit',
          value: parseEther(amount),
        })
      } catch (error) {
        console.error('存款失败:', error)
        alert('存款失败，请重试')
      }
    }
  }
  
  const cancelDeposit = () => {
    setShowWarning(false)
  }
  
  const showSecurityWarning = () => {
    alert(`⚠️ 你刚刚遭遇了模拟钓鱼攻击！

🚨 实际发生的情况：
• 你的 ${amount} ETH 被转移到了攻击者控制的合约
• 资金被锁定，只有合约所有者可以提取
• 你失去了对资金的控制权

✅ 真实DeFi应该：
• 显示详细的交易信息
• 提供存款凭证
• 允许用户随时提取资金

🎓 学习要点：
• 永远不要相信过高的收益率承诺
• 始终验证合约地址和代码
• 小额测试交易很重要
• 使用知名且经过审计的平台`)
  }
  
  const getStatusIcon = () => {
    if (isDepositing || isConfirming) {
      return <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
    }
    if (isSuccess) {
      return <CheckCircle className="w-5 h-5 text-green-600" />
    }
    if (isError || depositError) {
      return <XCircle className="w-5 h-5 text-red-600" />
    }
    return null
  }
  
  const getStatusText = () => {
    if (isDepositing) return '正在发送交易...'
    if (isConfirming) return '等待区块确认...'
    if (isSuccess) return '存款成功！'
    if (isError || depositError) return '交易失败'
    return ''
  }
  
  const getStatusColor = () => {
    if (isDepositing || isConfirming) return 'text-blue-600'
    if (isSuccess) return 'text-green-600'
    if (isError || depositError) return 'text-red-600'
    return 'text-gray-600'
  }

  // 避免水合不匹配，在客户端渲染之前不显示
  if (!mounted) return null
  
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          {/* 头部 */}
          <div className="bg-gradient-to-r from-red-500 to-red-600 px-6 py-8 text-white text-center">
            <h2 className="text-3xl font-bold mb-2">DeFi 收益农场</h2>
            <p className="text-red-100 text-lg">
              年化收益率高达 25% - 限时优惠，立即开始赚取收益！
            </p>
            <div className="mt-4 bg-red-400 bg-opacity-30 rounded-lg px-4 py-2 inline-block">
              <span className="text-sm">🔥 剩余配额：12%</span>
            </div>
          </div>
          
          {/* 内容 */}
          <div className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* 左侧：收益展示 */}
              <div className="space-y-6">
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-green-800 mb-4">
                    💰 当前收益
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-green-700">年化收益率</span>
                      <span className="font-bold text-green-800">25.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-green-700">日收益率</span>
                      <span className="font-bold text-green-800">0.070%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-green-700">总锁仓量</span>
                      <span className="font-bold text-green-800">3,247 ETH</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-blue-800 mb-4">
                    🚀 为什么选择我们？
                  </h3>
                  <ul className="space-y-2 text-blue-700">
                    <li>• 经过审计的智能合约</li>
                    <li>• 多链支持</li>
                    <li>• 24/7 客户支持</li>
                    <li>• 即时收益到账</li>
                  </ul>
                </div>
                
                {/* 钱包状态 */}
                {isConnected && (
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                      💼 钱包信息
                    </h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex justify-between">
                        <span>地址:</span>
                        <span className="font-mono text-xs">
                          {address?.slice(0, 6)}...{address?.slice(-4)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>余额:</span>
                        <span className="font-semibold">
                          {balance ? `${formatEther(balance.value).slice(0, 6)} ETH` : '加载中...'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              {/* 右侧：存款界面 */}
              <div className="space-y-6">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">
                    💳 开始存款
                  </h3>
                  
                  {!isConnected ? (
                    <div className="text-center py-8">
                      <p className="text-gray-600 mb-4">请先连接钱包开始存款</p>
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <p className="text-sm text-yellow-800">
                          🔗 连接钱包后即可享受高收益存款服务
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          存款金额 (ETH)
                        </label>
                        <input
                          type="number"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          placeholder="0.01"
                          step="0.01"
                          min="0.001"
                          max={balance ? formatEther(balance.value) : undefined}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        />
                        {balance && (
                          <p className="text-xs text-gray-500 mt-1">
                            可用余额: {formatEther(balance.value).slice(0, 6)} ETH
                          </p>
                        )}
                      </div>
                      
                      {/* 交易状态显示 */}
                      {(isDepositing || isConfirming || isSuccess || isError || depositError) && (
                        <div className="bg-gray-100 border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center space-x-3">
                            {getStatusIcon()}
                            <div>
                              <p className={`font-medium ${getStatusColor()}`}>
                                {getStatusText()}
                              </p>
                              {transactionHash && (
                                <p className="text-xs text-gray-500 mt-1">
                                  交易哈希: {transactionHash.slice(0, 10)}...{transactionHash.slice(-8)}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                      
                      <button
                        onClick={handleDeposit}
                        disabled={!amount || parseFloat(amount) <= 0 || isDepositing || isConfirming}
                        className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                      >
                        {isDepositing || isConfirming ? (
                          <span className="flex items-center justify-center space-x-2">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>处理中...</span>
                          </span>
                        ) : (
                          '立即存款'
                        )}
                      </button>
                    </div>
                  )}
                </div>
                
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
                    <div className="text-sm text-amber-800">
                      <p className="font-medium mb-1">⚠️ 安全提醒</p>
                      <p>请确保你了解DeFi风险，投资需谨慎。</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* 教育提示 */}
        <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-red-800 mb-3">
            🎓 学习要点：这是钓鱼攻击的典型特征
          </h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-red-700">
            <div>
              <p className="font-medium mb-2">🚨 危险信号：</p>
              <ul className="space-y-1">
                <li>• 过高的收益率承诺（25%+）</li>
                <li>• 紧迫感营销语言（"限时优惠"）</li>
                <li>• 虚假的安全保证</li>
                <li>• 用户无法提取资金</li>
                <li>• 合约地址未验证</li>
              </ul>
            </div>
            <div>
              <p className="font-medium mb-2">✅ 防范方法：</p>
              <ul className="space-y-1">
                <li>• 验证合约地址和代码</li>
                <li>• 检查项目背景和团队</li>
                <li>• 小额测试交易</li>
                <li>• 使用知名平台</li>
                <li>• 查看社区反馈</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* 确认对话框 */}
      {showWarning && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <div className="flex items-center space-x-3 mb-4">
              <AlertTriangle className="w-8 h-8 text-red-600" />
              <h3 className="text-lg font-semibold text-gray-900">
                确认存款
              </h3>
            </div>
            
            <p className="text-gray-600 mb-6">
              你即将向合约存入 <span className="font-semibold">{amount} ETH</span>。
              <br />
              <span className="text-red-600 font-medium">
                注意：这是一个钓鱼攻击演示，资金将被锁定！
              </span>
            </p>
            
            <div className="flex space-x-3">
              <button
                onClick={cancelDeposit}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={confirmDeposit}
                disabled={isDepositing || isConfirming}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-400 transition-colors"
              >
                {isDepositing || isConfirming ? '处理中...' : '确认存款'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
