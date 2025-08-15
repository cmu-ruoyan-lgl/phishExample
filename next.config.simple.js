/** @type {import('next').NextConfig} */
const nextConfig = {
  // 优化 SSR 和水合处理
  experimental: {
    // 启用更稳定的水合
    optimizePackageImports: ['@rainbow-me/rainbowkit', 'wagmi'],
  },
  
  // 使用 Next.js 内置的环境变量支持
  env: {
    SUPPRESS_WALLET_ERRORS: 'true',
  },
  
  // 简化的 webpack 配置，避免兼容性问题
  webpack: (config) => {
    // 基本的 fallback 配置
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      net: false,
      tls: false,
    };
    
    return config;
  },
};

module.exports = nextConfig;
