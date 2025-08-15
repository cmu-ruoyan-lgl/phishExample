'use client'

import { useEffect } from 'react'
import { walletErrorHandler } from '@/utils/walletErrorHandler'

export function WalletErrorHandlerScript() {
  useEffect(() => {
    // 在客户端初始化钱包扩展错误处理器
    walletErrorHandler.init()
    
    // 清理函数
    return () => {
      // 可以在这里添加清理逻辑
    }
  }, [])

  // 这个组件不渲染任何内容，只用于初始化错误处理器
  return null
}
