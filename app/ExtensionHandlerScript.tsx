'use client'

import { useEffect } from 'react'

export function ExtensionHandlerScript() {
  useEffect(() => {
    // 处理 Weava 扩展
    if (typeof window !== 'undefined') {
      const html = document.documentElement
      
      // 移除 Weava 扩展添加的属性
      if (html.classList.contains('weava-extension-context')) {
        html.classList.remove('weava-extension-context')
      }
      
      if (html.hasAttribute('data-weava-installed')) {
        html.removeAttribute('data-weava-installed')
      }
      
      // 监听扩展可能添加的新属性
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (mutation.type === 'attributes' && mutation.target === html) {
            const target = mutation.target as HTMLElement
            
            // 移除 Weava 相关属性
            if (target.classList.contains('weava-extension-context')) {
              target.classList.remove('weava-extension-context')
            }
            
            if (target.hasAttribute('data-weava-installed')) {
              target.removeAttribute('data-weava-installed')
            }
          }
        })
      })
      
      observer.observe(html, {
        attributes: true,
        attributeFilter: ['class', 'data-weava-installed']
      })
      
      return () => observer.disconnect()
    }
  }, [])

  return null
}
