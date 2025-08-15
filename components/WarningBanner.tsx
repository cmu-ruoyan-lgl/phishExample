'use client'

import { AlertTriangle, X } from 'lucide-react'
import { useState, useEffect } from 'react'

export function WarningBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setIsVisible(true)
  }, [])

  // 避免水合不匹配，在客户端渲染之前不显示
  if (!mounted) return null
  if (!isVisible) return null

  return (
    <div className="bg-red-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-5 h-5" />
            <div className="text-sm font-medium">
              <span className="font-bold">⚠️ 重要提醒：</span>
              这是一个区块链安全教育演示项目，仅用于学习钓鱼攻击原理和防范方法。
              <span className="font-bold">请勿在主网使用，不涉及真实资产。</span>
            </div>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="text-white hover:text-red-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
