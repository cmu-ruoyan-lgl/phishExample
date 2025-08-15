import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import { WalletErrorHandlerScript } from './WalletErrorHandlerScript'
import { ExtensionHandlerScript } from './ExtensionHandlerScript'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Phish Example',
  description: 'A phishing example application',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // 立即阻止 Solana 扩展注入 - 在扩展脚本执行之前
              (function() {
                'use strict';
                
                // 保存原始的 defineProperty 方法
                const originalDefineProperty = Object.defineProperty;
                const originalSetPrototypeOf = Object.setPrototypeOf;
                
                // 拦截 Object.defineProperty 调用
                Object.defineProperty = function(obj, prop, descriptor) {
                  if (obj === window && (prop === 'solana' || prop === 'btc' || prop === 'sui')) {
                    console.warn('🔒 阻止扩展尝试定义', prop, '属性');
                    return obj;
                  }
                  return originalDefineProperty.call(this, obj, prop, descriptor);
                };
                
                // 拦截 Object.setPrototypeOf 调用
                Object.setPrototypeOf = function(obj, prototype) {
                  if (obj === window) {
                    console.warn('🔒 阻止扩展尝试修改 window 原型');
                    return obj;
                  }
                  return originalSetPrototypeOf.call(this, obj, prototype);
                };
                
                // 立即删除并阻止重新定义
                const blockedProps = ['solana', 'btc', 'sui'];
                
                blockedProps.forEach(prop => {
                  if (window[prop]) {
                    delete window[prop];
                  }
                  
                  // 创建不可变的 undefined 属性
                  Object.defineProperty(window, prop, {
                    get: () => undefined,
                    set: () => {
                      console.warn('🔒 阻止设置', prop, '属性');
                    },
                    configurable: false,
                    enumerable: false
                  });
                });
                
                // 监听属性添加
                const originalSet = Reflect.set;
                Reflect.set = function(target, property, value, receiver) {
                  if (target === window && blockedProps.includes(property)) {
                    console.warn('🔒 阻止通过 Reflect.set 设置', property, '属性');
                    return true;
                  }
                  return originalSet.call(this, target, property, value, receiver);
                };
                
                console.log('🔒 Solana/BTC/Sui 扩展阻止器已激活');
              })();
            `
          }}
        />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <Providers>
          {children}
        </Providers>
        <WalletErrorHandlerScript />
        <ExtensionHandlerScript />
      </body>
    </html>
  )
}
