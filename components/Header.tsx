'use client'

import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Shield, AlertTriangle } from 'lucide-react'

export function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-red-100 rounded-lg">
              <Shield className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Phish Example</h1>
              <p className="text-xs text-gray-500">安全教育演示</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-gray-700 hover:text-red-600 transition-colors">
              关于项目
            </a>
            <a href="#how-it-works" className="text-gray-700 hover:text-red-600 transition-colors">
              工作原理
            </a>
            <a href="#prevention" className="text-gray-700 hover:text-red-600 transition-colors">
              防范方法
            </a>
          </nav>

          {/* Wallet Connect */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
              <AlertTriangle className="w-4 h-4" />
              <span>仅测试网</span>
            </div>
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  )
}
