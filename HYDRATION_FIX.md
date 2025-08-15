# 水合不匹配问题修复指南

## 问题描述

在开发环境中，Next.js 应用出现了水合不匹配错误：

```
ConsoleError: A tree hydrated but some attributes of the server rendered HTML didn't match the client properties.
```

## 错误分析

### 1. 主要原因
- **VS Code 扩展冲突**: VS Code 的 Live Server 扩展向 body 标签添加了额外的类名
- **浏览器扩展干扰**: 某些浏览器扩展在 React 加载前修改了 HTML
- **服务器/客户端差异**: 服务器渲染的 HTML 与客户端渲染不匹配

### 2. 具体表现
```html
<!-- 服务器渲染 -->
<body className="__className_e8ce0c">

<!-- 客户端渲染 (VS Code 扩展修改后) -->
<body className="__className_e8ce0c vsc-domain-localhost">
```

## 解决方案

### 1. 添加 suppressHydrationWarning

在 `app/layout.tsx` 中为 body 标签添加 `suppressHydrationWarning`：

```tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <Providers>
          {children}
        </Providers>
        <WalletErrorHandlerScript />
      </body>
    </html>
  )
}
```

### 2. 禁用 VS Code 扩展

如果问题持续存在，可以临时禁用以下 VS Code 扩展：
- Live Server
- Live Preview
- 其他可能修改 HTML 的扩展

### 3. 使用动态导入避免 SSR 问题

对于可能产生差异的组件，使用动态导入：

```tsx
import dynamic from 'next/dynamic'

const DynamicComponent = dynamic(() => import('./Component'), {
  ssr: false,
})
```

### 4. 环境变量处理

确保环境变量在服务器和客户端保持一致：

```tsx
// 使用 Next.js 内置的环境变量支持
const isDevelopment = process.env.NODE_ENV === 'development'
```

## 预防措施

### 1. 避免动态内容
- 不要在 SSR 组件中使用 `Date.now()`、`Math.random()`
- 避免基于用户本地时间的格式化
- 使用 `useEffect` 处理客户端特定的逻辑

### 2. 条件渲染
```tsx
// 正确的方式
const [isMounted, setIsMounted] = useState(false)

useEffect(() => {
  setIsMounted(true)
}, [])

if (!isMounted) {
  return <div>Loading...</div>
}
```

### 3. 类名处理
```tsx
// 使用 clsx 或 classnames 库
import clsx from 'clsx'

const className = clsx(
  inter.className,
  'base-styles',
  isActive && 'active'
)
```

## 验证修复

1. 重启开发服务器
2. 清除浏览器缓存
3. 检查控制台是否还有水合警告
4. 验证页面功能正常

## 注意事项

- `suppressHydrationWarning` 只是隐藏警告，不会修复根本问题
- 在生产环境中应该解决根本原因而不是隐藏警告
- 定期检查是否有新的水合问题出现

## 相关链接

- [React 水合不匹配文档](https://react.dev/link/hydration-mismatch)
- [Next.js 水合问题](https://nextjs.org/docs/messages/react-hydration-error)
- [VS Code 扩展冲突](https://code.visualstudio.com/docs/editor/extension-marketplace)
