/** @type {import('next').NextConfig} */
const nextConfig = {
  // 优化 SSR 和水合处理
  experimental: {
    // 启用更稳定的水合
    optimizePackageImports: ['@rainbow-me/rainbowkit', 'wagmi'],
  },
  
  // 优化 Webpack 配置
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      net: false,
      tls: false,
    };
    
    // 优化客户端组件的水合
    config.optimization.splitChunks = {
      ...config.optimization.splitChunks,
      cacheGroups: {
        default: false,
        vendors: false,
        // 将 React 相关库打包在一起
        react: {
          name: 'react',
          chunks: 'all',
          test: /[\\/]node_modules[\\/](react|react-dom|next)[\\/]/,
          priority: 40,
        },
        // 将 Web3 相关库打包在一起
        web3: {
          name: 'web3',
          chunks: 'all',
          test: /[\\/]node_modules[\\/](@rainbow-me|wagmi|viem)[\\/]/,
          priority: 30,
        },
      },
    };
    
    // 处理钱包扩展冲突
    config.externals = config.externals || [];
    config.externals.push({
      'window.ethereum': 'window.ethereum',

    });
    
    return config;
  },
  
  // 使用 Next.js 内置的环境变量支持
  env: {
    SUPPRESS_WALLET_ERRORS: 'true',
  },
};

module.exports = nextConfig;
